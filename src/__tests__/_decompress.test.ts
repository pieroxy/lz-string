/*
 * SPDX-License-Identifier: MIT
 */

import { describe, expect, test } from "vitest";

import { _compress } from "../_compress";
import { _decompress } from "../_decompress";

describe("_decompress", () => {
    test.each([1, 5, 6, 13, 15, 16, 17])("reads codes across %i-bit units", (width) => {
        const input = "aaa\0\xff\u0100\ud800x\udfff".repeat(100);
        const units: number[] = [];

        _compress(input, width, (value) => {
            units.push(value);
            return "";
        });
        expect(_decompress(units.length, 1 << (width - 1), (i) => units[i])).toBe(input);
    });

    test("prefetches exactly one unit when the end code lands on a boundary", () => {
        const calls: number[] = [];
        const output = _decompress(1, 32768, (i) => {
            calls.push(i);
            return i === 0 ? 0x218a : 0;
        });

        expect(output).toBe("aaa");
        expect(calls).toEqual([0, 1]);
    });

    test("preserves truncated input, invalid codes and custom masks", () => {
        expect(_decompress(1, 32, () => 8)).toBe("");
        expect(_decompress(1, 32768, () => 0x21b8)).toBeNull();
        expect(() => _decompress(1, 32, () => 48)).toThrow("No character found");
        expect(() => _decompress(1, 3, () => 1)).toThrow("No character found");
    });
});
