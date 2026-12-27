// `openuniverse submit`: prepare, check and propose a community submission.
// Pull requests go through the gh CLI the person (or their agent) already uses.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import {
  REPO,
  validate,
  serialize,
  githubLink,
  idFor,
  fromFlowith,
  isFlowith,
  parseCoordinates,
  slug,
} from "./submission.mjs";
import { findCity } from "./cities.mjs";

const usage = `openuniverse submit init [--from URL] [--title T --creator C --url U --cover U --description D]
                         [--video U] [--code U --license L] [--tags a,b] [--tools a,b]
                         [--made-with "Codex"|"Claude Code"|"Other"] [--model NAME]
                         [--place NAME] [--lat N --lon N] [--agent NAME] [--consent]
openuniverse submit check FILE
openuniverse submit link FILE      prefilled GitHub page that proposes the file
openuniverse submit pr FILE        fork, commit and open a pull request with gh`;

const read = (file) => {
  const result = validate(JSON.parse(readFileSync(file, "utf8")));
  if (!result.ok) {
    for (const e of result.errors)
      console.error((e.field || "file") + ": " + e.message);
    throw Error("Fix the fields above, then run submit check again");
  }
  return result.submission;
};

export async function submit([action, ...args], values) {
  if (action === "init") {
    const filled = values.from
      ? isFlowith(values.from)
        ? await fromFlowith(values.from)
        : { url: values.from }
      : {};
    const split = (v) =>
      v ? v.split(/[,，、]/).map((s) => s.trim()) : undefined;
    let place;
    if (values.lat !== undefined || values.lon !== undefined) {
      const at = parseCoordinates(values.lat + "," + values.lon);
      if (!at) throw Error("Use --lat -90..90 and --lon -180..180");
      place = { name: values.place ?? "", ...at };
    } else if (values.place) {
      const [city] = findCity(values.place, 1);
      if (!city)
        throw Error("Unknown place. Add --lat and --lon with --place NAME");
      place = { name: city.name, lat: city.lat, lon: city.lon };
    }
    const draft = Object.fromEntries(
      Object.entries({
        ...filled,
        title: values.title ?? filled.title,
        creator: values.creator ?? filled.creator,
        url: values.url ?? filled.url,
        cover: values.cover ?? filled.cover,
        video: values.video ?? filled.video,
        code: values.code ?? filled.code,
        license: values.license ?? filled.license,
        description: values.description ?? filled.description,
        tags: split(values.tags) ?? filled.tags,
        tools: split(values.tools) ?? filled.tools,
        madeWith: values["made-with"] ?? filled.madeWith,
        model: values.model ?? filled.model,
        place,
        via: values.agent ? "agent" : "cli",
        agent: values.agent,
        consent: values.consent || undefined,
      }).filter(([, v]) => v !== undefined),
    );
    draft.id =
      slug(values.id ?? filled.id ?? "") ||
      (draft.title ? idFor(draft.title, draft.creator) : "");
    const { ok, errors, submission } = validate(draft);
    process.stdout.write(serialize(submission));
    // Print the file even when incomplete, so it can be finished by hand.
    for (const e of errors)
      console.error("still needed · " + (e.field || "file") + ": " + e.message);
    if (!ok) process.exitCode = 2;
    return;
  }
  const [file] = args;
  if (!file) throw Error(usage);
  if (action === "check") {
    const s = read(file);
    console.log("✓ " + s.id + " is ready to submit");
  } else if (action === "link") {
    console.log(githubLink(read(file)));
  } else if (action === "pr") {
    const s = read(file);
    const gh = (...a) =>
      execFileSync("gh", a, {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "inherit"],
      }).trim();
    const user = gh("api", "user", "--jq", ".login");
    gh("repo", "fork", REPO, "--clone=false");
    const fork = user + "/" + REPO.split("/")[1];
    const base = gh(
      "api",
      "repos/" + REPO + "/git/ref/heads/main",
      "--jq",
      ".object.sha",
    );
    const branch = "submit/" + s.id;
    gh(
      "api",
      "repos/" + fork + "/git/refs",
      "-f",
      "ref=refs/heads/" + branch,
      "-f",
      "sha=" + base,
    );
    gh(
      "api",
      "-X",
      "PUT",
      "repos/" + fork + "/contents/community/" + s.id + ".json",
      "-f",
      "message=Submit " + s.title,
      "-f",
      "branch=" + branch,
      "-f",
      "content=" + Buffer.from(serialize(s)).toString("base64"),
    );
    const url = gh(
      "pr",
      "create",
      "--repo",
      REPO,
      "--head",
      user + ":" + branch,
      "--title",
      "Submit " + s.title,
      "--body",
      [
        "Adds `community/" +
          s.id +
          ".json`" +
          (s.place ? " · on the globe at " + s.place.name : "") +
          ".",
        "",
        "- Project: " + s.url,
        "- Creator: " + s.creator,
        "- " + (s.code ? "With code · " + s.license : "Video only"),
        "- Prepared " +
          (s.agent ? "by " + s.agent : "with the openuniverse CLI"),
        "",
        "The submitter confirms they made this project or have the creator's permission to list it.",
      ].join("\n"),
    );
    console.log(url);
  } else throw Error(usage);
}
export { usage };
