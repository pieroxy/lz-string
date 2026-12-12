// SPDX-License-Identifier: MIT

import { spawnSync } from "child_process";
import { readFileSync } from "fs";
import { createRequire } from "module";
import { expect, test } from "vitest";

const viteNode = createRequire(import.meta.url).resolve("vite-node/vite-node.mjs");
const cli = [viteNode, "src/cli.ts", "--lib", "/src/index.ts"];

test("the CLI reads stdin when no file is supplied", () => {
    const input = readFileSync("test/data/hello_world/data.bin");
    const { status, stdout, stderr } = spawnSync(process.execPath, cli, { input });

    expect(status, stderr.toString()).toBe(0);
    expect(stdout).toEqual(readFileSync("test/data/hello_world/raw.bin"));
});

test("the CLI reports a missing input file before reading it", () => {
    const missing = "test/data/hello_world/missing.bin";
    const { status, stderr } = spawnSync(process.execPath, [...cli, missing]);

    expect(status).toBe(1);
    expect(stderr.toString()).toBe(`Unable to find ${missing}\n`);
});
