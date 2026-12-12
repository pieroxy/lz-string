// SPDX-License-Identifier: MIT

import { spawnSync } from "child_process";
import { mkdtempSync, readFileSync, rmSync } from "fs";
import { build } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

let outDir: string;
let cli: string[];

// Run in a fresh Node process so the test runner cannot change the pipe descriptors.
beforeAll(async () => {
    outDir = mkdtempSync(".cli-");
    await build({
        configFile: false,
        logLevel: "silent",
        build: { ssr: true, outDir, lib: { entry: ["src/cli.ts", "src/index.ts"], formats: ["cjs"] } },
    });
    cli = [`${outDir}/cli.cjs`, "--lib", "./index.cjs"];
});

afterAll(() => rmSync(outDir, { recursive: true }));

test.each(["hello_world", "all_utf16"])("the CLI pipes %s from stdin to stdout", (fixture) => {
    const input = readFileSync(`test/data/${fixture}/data.bin`);
    const { status, stdout, stderr } = spawnSync(process.execPath, cli, { input });

    expect(status, stderr.toString()).toBe(0);
    expect(stdout).toEqual(readFileSync(`test/data/${fixture}/raw.bin`));
});

test("the CLI reports a missing input file before reading it", () => {
    const missing = "test/data/hello_world/missing.bin";
    const { status, stderr } = spawnSync(process.execPath, [...cli, missing]);

    expect(status).toBe(1);
    expect(stderr.toString()).toBe(`Unable to find ${missing}\n`);
});
