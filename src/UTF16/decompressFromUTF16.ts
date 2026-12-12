/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _decompress } from "../_decompress";

/**
 * Restores text from the 15-bit encoding produced by `compressToUTF16`.
 *
 * @param compressed - The compressed string, including trailing whitespace.
 * @returns The original text, `""` for `null` input, or `null` for an empty string.
 * @throws If the stream starts with an invalid two-bit code.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * console.log(LZString.decompressFromUTF16("\u0262\u2ca0 ")); // "Hi"
 * ```
 */
export function decompressFromUTF16(compressed: string | null) {
    if (compressed == null) return "";
    if (compressed == "") return null;

    return _decompress(compressed.length, 16384, (index) => compressed.charCodeAt(index) - 32);
}
