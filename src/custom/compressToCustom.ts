/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { compress } from "../raw/compress";

/**
 * Compresses text and writes each raw code unit as a fixed-width group of symbols
 * from the supplied alphabet. For example, hexadecimal uses four symbols per code unit.
 *
 * @param uncompressed - The text to compress.
 * @param dict - An ordered alphabet of at least two distinct UTF-16 code units, with no duplicates.
 * @returns The string for `decompressFromCustom`, or `""` for `null` input.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const hex = "0123456789ABCDEF";
 * const packed = LZString.compressToCustom("Hi", hex);
 * console.log(packed); // "0484B200"
 * console.log(LZString.decompressFromCustom(packed, hex)); // "Hi"
 * ```
 */
export function compressToCustom(uncompressed: string | null, dict: string): string {
    if (uncompressed == null) return "";

    const compressed: string = compress(uncompressed);
    const charsPerUnicodeChar: number = Math.ceil(Math.log(65536) / Math.log(dict.length));
    let res: string = "";

    for (let i = 0, TotalLen = compressed.length; i < TotalLen; i++) {
        let current_value = compressed.charCodeAt(i);

        for (let j = charsPerUnicodeChar - 1; j >= 0; j--) {
            const selector = Math.floor(current_value / Math.pow(dict.length, j));
            current_value = current_value % Math.pow(dict.length, j);
            res += dict.charAt(selector);
        }
    }

    return res;
}
