# OpenUniverse community

**English** · [简体中文](README.zh-CN.md)

[OpenUniverse](https://oniverse.ai) is a place to see what people make with AI, how they made it, and to make your own version. This repository is where you add yours: one JSON file, one pull request.

| [![Angkor Wat at sunrise, built in three.js](https://r2-bucket.flowith.net/community/711df5ff-fba1-44be-a9c5-b4f13e6308a5/poster.jpg)](https://oniverse.ai/work/community-flowith-angkor-wat) | [![A parcel robot in a peach courtyard](https://oniverse.ai/covers/delivered-to-number17.webp)](https://oniverse.ai/work/community-delivered-to-number17) | [![The Taj Mahal at first light](https://r2-bucket.flowith.net/community/b2d4ca6a-3183-48f9-9f13-1017af9e3236/poster.jpg)](https://oniverse.ai/work/community-flowith-taj-mahal) |
| --- | --- | --- |
| [Angkor Wat](https://oniverse.ai/work/community-flowith-angkor-wat) | [Delivered to Number 17](https://oniverse.ai/work/community-delivered-to-number17) | [Taj Mahal](https://oniverse.ai/work/community-flowith-taj-mahal) |

Look around first: [3D landmarks](https://oniverse.ai/collections/3d-landmarks) · [vibe-coded games](https://oniverse.ai/collections/vibe-coded-games) · [Three.js scenes](https://oniverse.ai/collections/three-js) · [videos made with code](https://oniverse.ai/collections/videos-made-with-code) · [all collections](https://oniverse.ai/collections)

## Share a project

**With the form.** Fill in [Share a project](https://oniverse.ai/#submit). It writes the file and opens it here on GitHub, ready to propose.

**With your agent.** Paste this into Claude Code, Codex or any other:

```text
Submit my project to OpenUniverse. Follow https://oniverse.ai/submit.md and show me the file before you open the pull request.
My project: <link>
```

**On the command line.** Node 22 or newer, nothing to install. The last step needs [`gh`](https://cli.github.com), signed in.

```sh
npx -y github:flowith-ai/openuniverse-community submit init --from https://flowith.io/community/<project> > my-project.json
npx -y github:flowith-ai/openuniverse-community submit check my-project.json
npx -y github:flowith-ai/openuniverse-community submit pr my-project.json
```

**By hand.** Add `community/<id>.json` as described in [community/README.md](community/README.md), run `npm test` and open a pull request.

## What happens next

1. A check reads your file and opens the cover. It says what to fix, if anything.
2. A person looks at the project, its credit and its rights, and merges it or answers in the pull request.
3. With the next release of the site, your project gets a page of its own, with your name and a link to you. It joins the community row in Discover and, if it shows a real place, the globe.

## What gets in

- You made it, or its creator said yes.
- It opens for everybody, without signing in.
- There is something in it that others can learn from. Source code or a `.blend` file helps most, and is not required.
- Links only. Keep private prompts, credentials and personal information out.

## Change or remove something

Open a pull request or [an issue](https://github.com/flowith-ai/openuniverse-community/issues/new/choose), or write to [support@flowith.cc](mailto:support@flowith.cc). You do not have to be the one who submitted it.

## License

Your project stays yours, under its own license. What is in this repository, the submission files included, is under [Apache 2.0](LICENSE).
