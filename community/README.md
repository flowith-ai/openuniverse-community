# The submission file

One project, one file, named after its `id`: `community/<id>.json`. The [form](https://oniverse.ai/#submit) and `openuniverse submit init` write it for you.

```json
{
  "$schema": "https://oniverse.ai/submit.schema.json",
  "id": "neon-harbour",
  "title": "Neon Harbour",
  "creator": "Ada Lovelace",
  "url": "https://example.com/neon-harbour",
  "cover": "https://example.com/neon-harbour.jpg",
  "video": "https://youtu.be/dQw4w9WgXcQ",
  "code": "https://github.com/ada/neon-harbour",
  "license": "MIT",
  "description": "Watch how the reflections stretch as the camera dips under the bridge.",
  "tags": ["city", "night"],
  "tools": ["Three.js", "Nano Banana 3"],
  "madeWith": "Claude Code",
  "model": "Claude Opus 5.6",
  "place": { "name": "Hong Kong", "lat": 22.32, "lon": 114.17 },
  "via": "agent",
  "agent": "Claude Code",
  "consent": true
}
```

- `url` leads to this project and no other. On a page that lists many, link to its place there: `#section`, or `#:~:text=` and its name as the page writes it. Two projects never share a `url`.
- `url`, `cover`, `video`, `code` and `creatorUrl` are public `https://` links. `video` can be an MP4/WebM file or a YouTube, Vimeo, Bilibili or X link.
- Add `code` only for public source, with its `license`. Projects with code are listed as **With code**; the rest as **Video only**.
- `download` is the source itself, one file anyone can open without signing in (a `.blend`, `.glb` or `.zip`), with its `downloadBytes` and `license`. The work page offers it as a button.
- `cover` opens as an image for everybody. It can live here instead: add `public/covers/<id>.webp`, about 1080 px wide, and point `cover` at `https://oniverse.ai/covers/<id>.webp`.
- `madeWith` is what made the work: `Codex`, `Claude Code`, or `Other` (another agent, by hand, or not known). **Make this** opens Flowith on it. Add the `model` when it is known, with its version. Both come from the creator or the project's own page, never a guess. `agent` is a different thing: what prepared this file.
- Give a `place` only when the work depicts it. Never infer one from where the creator lives.
- `consent: true` confirms you made the work or have the creator's permission. Reviewers check the source, credit and rights before merging.
- `id` is 3 to 64 lowercase letters, digits and hyphens. `description` is 20 to 320 characters: what is worth studying. Up to 6 `tags` and 6 `tools`. The rest of the limits are in [the schema](https://oniverse.ai/submit.schema.json), and `npm test` names whatever is off.
