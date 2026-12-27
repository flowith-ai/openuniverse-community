#!/usr/bin/env node
// openuniverse submit: prepare, check and propose a project for oniverse.ai. No dependencies: Node 22+.
import { parseArgs } from "node:util";
import { submit, usage } from "./scripts/submit.mjs";

const text = { type: "string" };
const {
  values,
  positionals: [command, ...args],
} = parseArgs({
  allowPositionals: true,
  options: {
    from: text,
    id: text,
    title: text,
    creator: text,
    url: text,
    cover: text,
    video: text,
    code: text,
    license: text,
    description: text,
    tags: text,
    tools: text,
    "made-with": text,
    model: text,
    place: text,
    lat: text,
    lon: text,
    agent: text,
    consent: { type: "boolean" },
  },
});
if (command === "submit" && args.length) await submit(args, values);
else {
  console.error(usage);
  process.exitCode = 1;
}
