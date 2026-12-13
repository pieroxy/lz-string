/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _compress } from "../_compress";
import keyStrBase64 from "./keyStrBase64";

/**
 * Compresses text using the Base64 alphabet. LZ-String pads the result to a multiple of
 * four characters with up to three `=` signs. Use `decompressFromBase64` to decode it.
 *
 * @param input - The text to compress.
 * @returns The padded string, or `""` for `null` input.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const packed = LZString.compressToBase64("hello");
 * console.log(packed); // "BYUwNmD2Q==="
 * console.log(LZString.decompressFromBase64(packed)); // "hello"
 * ```
 */
export function compressToBase64(input: string | null): string {
    if (input == null) {
        return "";
    }

    const res = _compress(input, 6, (a) => keyStrBase64.charAt(a));

    // To produce valid Base64
    switch (res.length % 4) {
        default: // When could this happen ?
        case 0:
            return res;
        case 1:
            return res + "===";
        case 2:
            return res + "==";
        case 3:
            return res + "=";
    }
}
