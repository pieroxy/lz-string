// SPDX-License-Identifier: MIT

import { execFileSync } from "child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "fs";
import { createRequire } from "module";
import { tmpdir } from "os";
import { join } from "path";
import { expect, test } from "vitest";

import { loadBinaryFile } from "../node";

const viteNode = createRequire(import.meta.url).resolve("vite-node/vite-node.mjs");
const cli = [viteNode, "src/cli.ts", "--lib", "/src/index.ts", "-d", "-e", "base64"];
const fixture = "test/data/hello_world";

test("the CLI accepts Base64 text with line breaks", () => {
    const dir = mkdtempSync(join(tmpdir(), "lz-string-base64-"));
    try {
        const input = join(dir, "encoded.txt");
        const encoded = loadBinaryFile(join(fixture, "base64.bin"));

        writeFileSync(input, encoded.slice(0, 8) + "\r\n" + encoded.slice(8) + "\n");
        const result = execFileSync(process.execPath, [...cli, input]);

        expect(result).toEqual(readFileSync(join(fixture, "data.bin")));
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test("the CLI still accepts binary Base64 files", () => {
    const result = execFileSync(process.execPath, [...cli, join(fixture, "base64.bin")]);

    expect(result).toEqual(readFileSync(join(fixture, "data.bin")));
});
