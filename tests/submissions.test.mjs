// Every file in community/ passes the check that the site runs before it publishes one.
// For a pull request, NEW lists the files that it adds or changes: a new id has to be free, and every cover has to open.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import test from "node:test";
import { validate } from "../scripts/submission.mjs";

const root = new URL("../", import.meta.url);
const read = (file) => {
  const text = readFileSync(new URL("community/" + file, root), "utf8");
  try {
    return JSON.parse(text);
  } catch (e) {
    throw Error("community/" + file + " is not valid JSON: " + e.message);
  }
};
const files = readdirSync(new URL("community/", root)).filter(
  (file) => file !== "README.md",
);

for (const file of files)
  test("community/" + file, () => {
    assert.match(file, /\.json$/, "Only JSON files belong in community/");
    const input = read(file);
    const { errors } = validate(input);
    assert.ok(
      !errors.length,
      errors.map((e) => (e.field || "file") + ": " + e.message).join("\n"),
    );
    assert.equal(file, input.id + ".json", "Name the file after its id");
    assert.equal(input.live, undefined, "live: the maintainers add this");
  });

test("no project is here twice", () => {
  const seen = new Map();
  for (const file of files) {
    const { url } = read(file);
    assert.ok(!seen.has(url), file + " and " + seen.get(url) + " share a url");
    seen.set(url, file);
  }
});

// Lines of git's --name-status: A or M, a tab, the path.
const touched = (process.env.NEW ?? "")
  .split("\n")
  .map((line) => line.split("\t"))
  .filter(([, path]) => /^community\/[^/]+\.json$/.test(path))
  .map(([how, path]) => ({ added: how === "A", file: basename(path) }));

for (const { file, added } of touched)
  if (added)
    test("the id of community/" + file + " is free", async () => {
      const page =
        "https://oniverse.ai/work/community-" + basename(file, ".json");
      const { status } = await fetch(page, {
        method: "HEAD",
        signal: AbortSignal.timeout(20000),
      });
      assert.notEqual(status, 200, page + " is another project. Use a new id");
    });

const OWN = "https://oniverse.ai/covers/";
for (const { file } of touched)
  test("the cover of community/" + file + " opens", async () => {
    const { cover } = read(file);
    if (cover.startsWith(OWN)) {
      const name = cover.slice(OWN.length);
      assert.match(name, /^[a-z0-9-]+\.webp$/, "Use <id>.webp");
      if (existsSync(new URL("public/covers/" + name, root))) return;
    }
    const answer = await fetch(cover, {
      signal: AbortSignal.timeout(20000),
    }).catch((e) => assert.fail("cover did not answer: " + e.message));
    await answer.body?.cancel();
    assert.ok(answer.ok, "cover answered " + answer.status);
    assert.match(
      answer.headers.get("content-type") ?? "",
      /^image\//,
      "cover is not an image",
    );
  });
