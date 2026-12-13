/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _compress } from "../_compress";

/**
 * Compresses text into valid UTF-16 for storage in systems such as `localStorage`.
 * Each encoded code unit carries 15 bits. Keep the trailing space when saving the result.
 *
 * @param input - The text to compress.
 * @returns The compressed string ending in a space, or `""` for `null` input.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const packed = LZString.compressToUTF16("Hi");
 * console.log(packed.endsWith(" ")); // true
 * console.log(LZString.decompressFromUTF16(packed)); // "Hi"
 * ```
 */
export function compressToUTF16(input: string | null) {
    if (input == null) return "";

    return _compress(input, 15, (a) => String.fromCharCode(a + 32)) + " ";
}
