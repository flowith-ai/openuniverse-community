// The OpenUniverse community submission standard, v1. One JSON file per
// project in community/<id>.json. The web form, the agent CLI, CI and the
// Worker all validate with this module, so a file that passes here publishes.
// No dependencies: Node 22+, browsers and Workers share it.

export const REPO = "flowith-ai/openuniverse-community";
export const SCHEMA_URL = "https://oniverse.ai/submit.schema.json";
export const categories = [
  "Motion",
  "3D",
  "Design",
  "Art",
  "Web & UI",
  "Games",
  "Interactive",
  "Science",
  "Data",
];
// What made a work. Make this opens Flowith on it, so every file says one.
export const makers = ["Codex", "Claude Code", "Other"];
// The models each of them runs, by the start of their names.
const family = { Codex: "GPT", "Claude Code": "Claude" };
const keys = [
  "$schema",
  "id",
  "title",
  "creator",
  "creatorUrl",
  "url",
  "cover",
  "video",
  "code",
  "download",
  "downloadBytes",
  "license",
  "description",
  "category",
  "tags",
  "tools",
  "madeWith",
  "model",
  "place",
  "seconds",
  "width",
  "height",
  "live",
  "via",
  "agent",
  "consent",
];

// A JSON Schema for editors and agents. validate() is the authority.
export const schema = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: SCHEMA_URL,
  title: "OpenUniverse community submission",
  type: "object",
  additionalProperties: false,
  required: [
    "id",
    "title",
    "creator",
    "url",
    "cover",
    "description",
    "madeWith",
    "via",
    "consent",
  ],
  properties: {
    $schema: { type: "string" },
    id: {
      type: "string",
      pattern: "^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$",
      description: "Lowercase words joined by hyphens. Also the file name.",
    },
    title: { type: "string", minLength: 2, maxLength: 90 },
    creator: {
      type: "string",
      minLength: 1,
      maxLength: 80,
      description: "Who made the work, as they want to be credited.",
    },
    creatorUrl: { type: "string", format: "uri", pattern: "^https://" },
    url: {
      type: "string",
      format: "uri",
      pattern: "^https://",
      description:
        "The public page of this project alone. On a page that lists many, link to its place: #section or #:~:text=its%20name.",
    },
    cover: {
      type: "string",
      format: "uri",
      pattern: "^https://",
      description: "A public 16:9 image (JPEG, PNG or WebP) the creator owns.",
    },
    video: {
      type: "string",
      format: "uri",
      pattern: "^https://",
      description: "An MP4/WebM file, or a YouTube, Vimeo, Bilibili or X link.",
    },
    code: {
      type: "string",
      format: "uri",
      pattern: "^https://",
      description: "Public source. Marks the project With code.",
    },
    download: {
      type: "string",
      format: "uri",
      pattern: "^https://",
      description:
        "The editable source as one file anyone can download without signing in, e.g. a .blend, .glb or .zip.",
    },
    downloadBytes: {
      type: "integer",
      minimum: 1,
      description: "The size of download, shown beside its button.",
    },
    license: {
      type: "string",
      maxLength: 80,
      description: "Required with code or download, e.g. MIT or CC-BY-4.0.",
    },
    description: {
      type: "string",
      minLength: 20,
      maxLength: 320,
      description: "What is worth studying, in one or two sentences.",
    },
    category: { enum: categories },
    tags: {
      type: "array",
      maxItems: 6,
      items: { type: "string", minLength: 1, maxLength: 32 },
    },
    tools: {
      type: "array",
      maxItems: 6,
      items: { type: "string", minLength: 1, maxLength: 32 },
      description:
        "What else it took: software, engines, image, video and sound models.",
    },
    madeWith: {
      enum: makers,
      description:
        "The agent that made the work, which Make this opens on. Other: another agent, by hand, or not known.",
    },
    model: {
      type: "string",
      minLength: 1,
      maxLength: 40,
      description:
        "The language model that made the work, with its version, e.g. GPT-6.3 Astra or Claude Opus 5.6.",
    },
    place: {
      type: "object",
      additionalProperties: false,
      required: ["name", "lat", "lon"],
      description:
        "Only the place the work depicts, never where its creator lives.",
      properties: {
        name: { type: "string", minLength: 1, maxLength: 80 },
        lat: { type: "number", minimum: -90, maximum: 90 },
        lon: { type: "number", minimum: -180, maximum: 180 },
      },
    },
    seconds: { type: "number", exclusiveMinimum: 0, maximum: 7200 },
    width: { type: "integer", minimum: 16, maximum: 8192 },
    height: { type: "integer", minimum: 16, maximum: 8192 },
    live: {
      type: "object",
      additionalProperties: false,
      required: ["scene", "bytes"],
      description:
        "Set by maintainers: the work as a live Blender scene on OpenUniverse's CDN (src/universe/blender).",
      properties: {
        scene: { type: "string", pattern: "^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$" },
        bytes: { type: "integer", minimum: 1 },
        motion: { enum: ["still", "path", "animation"] },
        room: {
          type: "object",
          additionalProperties: false,
          description:
            "How far the view may go before it meets a wall or leaves by a window: degrees to the left, right and up, and how many times farther out.",
          properties: {
            left: { type: "number", minimum: 0, maximum: 180 },
            right: { type: "number", minimum: 0, maximum: 180 },
            up: { type: "number", minimum: 0, maximum: 90 },
            out: { type: "number", minimum: 1, maximum: 4 },
          },
        },
      },
    },
    via: {
      enum: ["web", "agent", "cli"],
      description: "How the file was prepared.",
    },
    agent: {
      type: "string",
      maxLength: 60,
      description:
        "The agent that prepared this file. The one that made the work goes in madeWith.",
    },
    consent: {
      const: true,
      description:
        "The submitter made the work or has the creator's permission to list it.",
    },
  },
};

// One line each: what is written here goes into the prompt of Make this.
const text = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : v);
// Public HTTPS only: no credentials, no local or private hosts.
export function publicUrl(value) {
  if (typeof value !== "string" || value.length > 500) return false;
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return (
    url.protocol === "https:" &&
    !url.username &&
    !url.password &&
    !/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[|0\.)/i.test(
      url.hostname,
    ) &&
    url.hostname.includes(".")
  );
}
const list = (v) =>
  Array.isArray(v)
    ? [...new Set(v.map(text).filter((s) => typeof s === "string" && s))]
    : v;
// Letters NFKD leaves whole, spelled out so "Hamnøy" becomes "hamnoy".
const spelled = {
  ø: "o",
  æ: "ae",
  œ: "oe",
  ß: "ss",
  đ: "d",
  ł: "l",
  þ: "th",
  ð: "d",
};
export const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[øæœßđłþð]/g, (c) => spelled[c])
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/, "");

/** The id for a work of this title. slug spells only Latin letters, so a title
 * it cannot say in full ("雨夜", "雪山 3D") or that comes out too short to be an
 * id ("Go") also carries a mark made from the title and its creator. */
export function idFor(title, creator = "") {
  const id = slug(title);
  if (id.length > 2 && !/(?!\p{Script=Latin})\p{L}/u.test(title)) return id;
  let mark = 0x811c9dc5;
  for (const c of (title.trim() + "\n" + creator.trim()).normalize("NFC"))
    mark = Math.imul(mark ^ c.codePointAt(0), 0x01000193) >>> 0;
  return (
    (id || slug(creator) || "work").slice(0, 56).replace(/-+$/, "") +
    "-" +
    mark.toString(36).padStart(7, "0")
  );
}

const roomRange = { left: [0, 180], right: [0, 180], up: [0, 90], out: [1, 4] };
const validRoom = (room) =>
  !!room &&
  typeof room === "object" &&
  !Array.isArray(room) &&
  Object.entries(room).every(
    ([k, n]) =>
      Object.hasOwn(roomRange, k) &&
      typeof n === "number" &&
      n >= roomRange[k][0] &&
      n <= roomRange[k][1],
  );

/**
 * Check a submission. Returns the normalized record and every problem found,
 * each with the field it belongs to, so forms and agents can fix it in one pass.
 */
export function validate(input) {
  const errors = [];
  const fail = (field, message) => errors.push({ field, message });
  if (!input || typeof input !== "object" || Array.isArray(input))
    return {
      ok: false,
      errors: [{ field: "", message: "Expected an object" }],
    };
  for (const key of Object.keys(input))
    if (!keys.includes(key)) fail(key, "Unknown field");
  const s = {};
  for (const key of keys)
    if (input[key] !== undefined) s[key] = text(input[key]);
  s.tags = list(input.tags ?? []);
  s.tools = list(input.tools ?? []);
  const sized = (field, min, max) => {
    const v = s[field];
    if (typeof v !== "string" || v.length < min)
      fail(field, min > 1 ? "Use at least " + min + " characters" : "Required");
    else if (v.length > max) fail(field, "Use at most " + max + " characters");
  };
  if (
    typeof s.id !== "string" ||
    !/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(s.id)
  )
    fail("id", "Use 3–64 lowercase letters, digits and hyphens");
  sized("title", 2, 90);
  sized("creator", 1, 80);
  sized("description", 20, 320);
  for (const field of ["url", "cover"])
    if (!publicUrl(s[field])) fail(field, "Use a public https:// link");
  for (const field of ["creatorUrl", "video", "code", "download"])
    if (s[field] !== undefined && !publicUrl(s[field]))
      fail(field, "Use a public https:// link");
  if (
    s.downloadBytes !== undefined &&
    !(s.download && Number.isInteger(s.downloadBytes) && s.downloadBytes > 0)
  )
    fail("downloadBytes", "Use the size of download in bytes");
  if (s.code !== undefined || s.download !== undefined) sized("license", 1, 80);
  else if (s.license !== undefined && typeof s.license !== "string")
    fail("license", "Use text");
  if (s.category !== undefined && !categories.includes(s.category))
    fail("category", "Use one of " + categories.join(", "));
  for (const field of ["tags", "tools"]) {
    const v = s[field];
    if (!Array.isArray(v)) fail(field, "Use a list");
    else if (v.length > 6) fail(field, "Use at most 6");
    else if (v.some((t) => typeof t !== "string" || t.length > 32))
      fail(field, "Use short text, at most 32 characters each");
  }
  if (!makers.includes(s.madeWith))
    fail("madeWith", "Use one of " + makers.join(", "));
  if (s.model !== undefined) {
    const maker = family[s.madeWith];
    sized("model", 1, 40);
    if (maker && !String(s.model).toLowerCase().startsWith(maker.toLowerCase()))
      fail("model", s.madeWith + " runs " + maker + " models");
  }
  if (s.place !== undefined) {
    const p = s.place;
    const lat = Number(p?.lat),
      lon = Number(p?.lon);
    if (
      !p ||
      typeof p !== "object" ||
      Object.keys(p).some((k) => !["name", "lat", "lon"].includes(k))
    )
      fail("place", "Use name, lat and lon");
    else if (typeof p.name !== "string" || !p.name.trim() || p.name.length > 80)
      fail("place", "Name the place");
    else if (
      typeof p.lat !== "number" ||
      typeof p.lon !== "number" ||
      !(Math.abs(lat) <= 90) ||
      !(Math.abs(lon) <= 180)
    )
      fail("place", "Use latitude −90 to 90 and longitude −180 to 180");
    else
      s.place = {
        name: p.name.trim(),
        lat: Math.round(lat * 1e4) / 1e4,
        lon: Math.round(lon * 1e4) / 1e4,
      };
  }
  if (
    s.seconds !== undefined &&
    !(typeof s.seconds === "number" && s.seconds > 0 && s.seconds <= 7200)
  )
    fail("seconds", "Use a duration up to 7200 seconds");
  for (const field of ["width", "height"])
    if (
      s[field] !== undefined &&
      !(Number.isInteger(s[field]) && s[field] >= 16 && s[field] <= 8192)
    )
      fail(field, "Use whole pixels from 16 to 8192");
  if (s.live !== undefined) {
    const l = s.live;
    if (
      !l ||
      typeof l !== "object" ||
      Object.keys(l).some(
        (k) => !["scene", "bytes", "motion", "room"].includes(k),
      ) ||
      typeof l.scene !== "string" ||
      !/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(l.scene) ||
      !(Number.isInteger(l.bytes) && l.bytes > 0) ||
      (l.motion !== undefined &&
        !["still", "path", "animation"].includes(l.motion)) ||
      (l.room !== undefined && !validRoom(l.room))
    )
      fail(
        "live",
        "Use scene (a folder name), bytes and an optional motion and room",
      );
  }
  if (!["web", "agent", "cli"].includes(s.via))
    fail("via", "Use web, agent or cli");
  if (
    s.agent !== undefined &&
    (typeof s.agent !== "string" || s.agent.length > 60)
  )
    fail("agent", "Use at most 60 characters");
  if (s.consent !== true)
    fail("consent", "Confirm you made this or have the creator's permission");
  return { ok: !errors.length, errors, submission: s };
}

// One file, in a stable key order, ready to commit.
export function serialize(s) {
  const out = { $schema: SCHEMA_URL };
  for (const key of keys.slice(1)) {
    const v = s[key];
    if (v === undefined || v === "" || (Array.isArray(v) && !v.length))
      continue;
    out[key] = v;
  }
  return JSON.stringify(out, null, 2) + "\n";
}

// Players for links the site can embed. Anything else stays a source link.
export function embedFor(video) {
  if (!video) return {};
  const url = new URL(video);
  const host = url.hostname.replace(/^www\.|^m\./, "");
  if (/\.(mp4|webm|m4v)$/i.test(url.pathname)) return { video };
  const yt =
    host === "youtu.be"
      ? url.pathname.slice(1)
      : host === "youtube.com" &&
        (url.searchParams.get("v") ??
          url.pathname.match(/^\/shorts\/([\w-]+)/)?.[1]);
  if (yt && /^[\w-]{6,20}$/.test(yt))
    return { embed: "https://www.youtube-nocookie.com/embed/" + yt };
  const vimeo = host === "vimeo.com" && url.pathname.match(/^\/(\d+)/)?.[1];
  if (vimeo) return { embed: "https://player.vimeo.com/video/" + vimeo };
  const bv =
    host === "bilibili.com" && url.pathname.match(/\/video\/(BV\w+)/)?.[1];
  if (bv)
    return {
      embed: "https://player.bilibili.com/player.html?autoplay=0&bvid=" + bv,
    };
  return {};
}

export const workId = (s) => "community-" + s.id;
export const permalink = (s) => "/work/" + workId(s);

// Pictures kept in public/covers load from whichever address serves the site.
const cover = (s) =>
  s.cover.replace(/^https:\/\/oniverse\.ai(?=\/covers\/)/, "");

// The gallery record for a published submission.
export function toWork(s) {
  const media = embedFor(s.video);
  const moving = !!(media.video || media.embed || s.seconds || s.video);
  return {
    id: workId(s),
    feed: "submission",
    source: s.url,
    title: s.title,
    author: s.creator,
    category: s.category ?? (moving ? "Motion" : "Interactive"),
    cover: cover(s),
    color: "#1d1d1f",
    width: s.width ?? 1600,
    height: s.height ?? 900,
    tags: s.tags ?? [],
    tools: s.tools ?? [],
    reported: [s.madeWith !== "Other" && s.madeWith, s.model]
      .filter(Boolean)
      .map((name) => ({ name })),
    rights: "Listed by its creator or with their permission",
    description: s.description,
    permalink: permalink(s),
    ...(s.code ? { code: s.code, license: s.license } : {}),
    ...(s.download
      ? {
          project: s.download,
          projectBytes: s.downloadBytes,
          license: s.license,
        }
      : {}),
    ...(s.seconds ? { seconds: s.seconds } : {}),
    ...(s.live ? { live: s.live } : {}),
    ...media,
  };
}

// The globe row and detail record, for submissions with a place.
export function toPlace(s) {
  if (!s.place) return;
  return {
    row: {
      id: workId(s),
      title: s.title,
      place: s.place.name,
      lat: s.place.lat,
      lon: s.place.lon,
      kind: s.code ? 1 : 2,
      rank: 0.5,
      thumb: cover(s),
    },
    detail: {
      id: workId(s),
      title: s.title,
      place: s.place.name,
      lat: s.place.lat,
      lon: s.place.lon,
      author: s.creator,
      parts: [s.description],
      href: permalink(s),
      ...(s.code ? { code: s.code, license: s.license } : {}),
      // Live Blender scenes open on the globe; the original stays one click away.
      ...(s.live ? { live: s.live, poster: cover(s), source: s.url } : {}),
    },
  };
}

// A prefilled "new file" page on GitHub. Without write access, GitHub forks
// the repository and turns the commit into a pull request.
export function githubLink(s) {
  const url = new URL("https://github.com/" + REPO + "/new/main/community");
  url.searchParams.set("filename", s.id + ".json");
  url.searchParams.set("value", serialize(s));
  return url.href;
}

// What a person can hand to their own agent to finish the submission.
export function agentPrompt(s) {
  return [
    "Submit this project to the OpenUniverse community (https://github.com/" +
      REPO +
      ").",
    "Follow https://oniverse.ai/submit.md. Add the file below as community/" +
      s.id +
      ".json in a pull request, then share the link with me.",
    "With gh signed in: npx -y github:" + REPO + " submit pr <file>.",
    "",
    serialize({ ...s, via: "agent" }).trim(),
  ].join("\n");
}

// What made a Flowith project: the agent and the language model its release and
// its tools name. Neither is guessed, so a project that names none has none.
function maker(project, release) {
  const names = [
    release.agent,
    ...(project.tools ?? []),
    ...(project.manifest?.models ?? []).map((m) => m?.name),
  ].filter((name) => typeof name === "string");
  const model = names.find((name) =>
    /^(?:gpt[\s-]*\d|claude[\s-]*(?:opus|sonnet|fable|haiku)(?![a-z]))/i.test(
      name,
    ),
  );
  return {
    madeWith: makers.find((m) =>
      names.some((name) => name.toLowerCase() === m.toLowerCase()),
    ),
    model: model?.slice(0, 40),
  };
}

const FLOWITH =
  /^https:\/\/(?:www\.)?flowith\.io\/community\/([a-z0-9][a-z0-9-]{0,80})\/?(?:\?(?:.*&)?v=(\d+))?/i;
export const isFlowith = (url) => FLOWITH.test(url ?? "");

/**
 * Fill a submission from a public Flowith Community project. Public releases
 * only, without credentials. Pass fetch for tests.
 */
export async function fromFlowith(link, read = fetch) {
  const match = FLOWITH.exec(link);
  if (!match) throw Error("Not a Flowith Community link");
  const [, name, v] = match;
  const api = new URL(
    "https://edge.flowith.io/hub/projects/" + encodeURIComponent(name),
  );
  if (v) api.searchParams.set("v", v);
  const response = await read(api.href, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok) throw Error("Flowith Community did not find this project");
  const page = await response.json();
  const project = page?.project ?? {};
  if (page?.listed !== true || project.visibility !== "public")
    throw Error("This project is not public on Flowith Community");
  const version = Number(page.version);
  const release =
    page.releases?.find((r) => r.n === version) ?? project.latest ?? {};
  const url = "https://flowith.io/community/" + project.slug + "?v=" + version;
  const https = (u) => (publicUrl(u) ? u : undefined);
  const license = project.license ?? project.origin?.license;
  return {
    id: slug(project.slug ?? name),
    title: String(project.title ?? "").slice(0, 90),
    creator: String(project.origin?.author ?? project.owner?.name ?? "").slice(
      0,
      80,
    ),
    creatorUrl: https(project.origin?.url),
    url,
    cover: https(release.posterUrl),
    video: https(release.filmUrl),
    // Community projects publish their full source with each release.
    code: url + "&tab=files",
    // Hub licenses can run on; keep the first clause, e.g. "MIT, copyright 2026 …".
    license: license
      ? String(license).split(";")[0].trim().slice(0, 80)
      : undefined,
    description: String(project.summary ?? "").slice(0, 320),
    tags: (project.tags ?? []).slice(0, 6).map(String),
    tools: (project.tools ?? []).slice(0, 6).map(String),
    ...maker(project, release),
    seconds: release.durationMs
      ? Math.round(release.durationMs / 100) / 10
      : undefined,
    width: release.posterWidth ?? release.width,
    height: release.posterHeight ?? release.height,
  };
}

// Coordinates typed or pasted from a map link: "22.3, 114.17" or …/@22.3,114.17,12z.
export function parseCoordinates(value) {
  const m =
    /@(-?\d{1,2}(?:\.\d+)?),\s*(-?\d{1,3}(?:\.\d+)?)/.exec(value) ??
    /(?:^|[^\d.-])(-?\d{1,2}(?:\.\d+)?)\s*[,，、 ]\s*(-?\d{1,3}(?:\.\d+)?)(?:$|[^\d.])/.exec(
      value,
    );
  if (!m) return;
  const lat = Number(m[1]),
    lon = Number(m[2]);
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return;
  return { lat, lon };
}
