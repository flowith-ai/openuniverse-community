# OpenUniverse 社区投稿

[English](README.md) · **简体中文**

在 [OpenUniverse](https://oniverse.ai/zh) 上，你能看到大家用 AI 做了什么、怎么做的，也能动手做一个自己的版本。这个仓库用来收你的作品：一个 JSON 文件，一个 Pull Request。

| [![three.js 搭的吴哥窟日出](https://r2-bucket.flowith.net/community/711df5ff-fba1-44be-a9c5-b4f13e6308a5/poster.jpg)](https://oniverse.ai/zh/work/community-flowith-angkor-wat) | [![走过桃色院子的送货机器人](https://oniverse.ai/covers/delivered-to-number17.webp)](https://oniverse.ai/zh/work/community-delivered-to-number17) | [![清晨的泰姬陵](https://r2-bucket.flowith.net/community/b2d4ca6a-3183-48f9-9f13-1017af9e3236/poster.jpg)](https://oniverse.ai/zh/work/community-flowith-taj-mahal) |
| --- | --- | --- |
| [Angkor Wat](https://oniverse.ai/zh/work/community-flowith-angkor-wat) | [Delivered to Number 17](https://oniverse.ai/zh/work/community-delivered-to-number17) | [Taj Mahal](https://oniverse.ai/zh/work/community-flowith-taj-mahal) |

先逛逛：[3D 地标](https://oniverse.ai/zh/collections/3d-landmarks) · [Vibe Coding 做的游戏](https://oniverse.ai/zh/collections/vibe-coded-games) · [Three.js 场景](https://oniverse.ai/zh/collections/three-js) · [用代码做的视频](https://oniverse.ai/zh/collections/videos-made-with-code) · [全部合集](https://oniverse.ai/zh/collections)

## 分享作品

**填表单。** 打开[分享作品](https://oniverse.ai/zh#submit)填好，它会写好文件，并在 GitHub 上打开，直接提交就行。

**交给你的 Agent。** 把这段话发给 Claude Code、Codex 或别的 Agent：

```text
把我的作品投稿到 OpenUniverse。照着 https://oniverse.ai/submit.md 做，开 Pull Request 之前先给我看文件。
我的作品：<链接>
```

**用命令行。** 需要 Node 22 或更新的版本，不用安装别的。最后一步需要登录好的 [`gh`](https://cli.github.com)。

```sh
npx -y github:flowith-ai/openuniverse-community submit init --from https://flowith.io/community/<作品> > my-project.json
npx -y github:flowith-ai/openuniverse-community submit check my-project.json
npx -y github:flowith-ai/openuniverse-community submit pr my-project.json
```

**自己写。** 照着 [community/README.md](community/README.md) 新建 `community/<id>.json`，跑一下 `npm test`，再开 Pull Request。

## 提交之后

1. 自动检查会读你的文件，并打开封面看一眼。有要改的，它会告诉你改哪里。
2. 有人来看作品、署名和授权，然后合并，或者在 Pull Request 里回复你。
3. 网站下一次更新时，你的作品会有自己的页面，写着你的名字，带着你的链接。它会出现在「发现」的社区一栏；如果作品画的是真实的地方，还会出现在地球上。

## 什么样的作品能收

- 是你做的，或者作者同意了。
- 谁都能打开，不用登录。
- 别人能从里面学到点什么。带源码或 `.blend` 文件最好，没有也可以。
- 只放链接。不要放私人提示词、密钥和个人信息。

## 修改或下架

开一个 Pull Request 或 [Issue](https://github.com/flowith-ai/openuniverse-community/issues/new/choose)，也可以写信到 [support@flowith.cc](mailto:support@flowith.cc)。不是投稿人也可以提。

## 许可

作品仍然是你的，用它自己的许可。这个仓库里的内容（包括投稿文件）用 [Apache 2.0](LICENSE)。
