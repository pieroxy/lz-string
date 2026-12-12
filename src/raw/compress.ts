/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _compress } from "../_compress";

/**
 * Compresses text into a binary string with 16 bits per code unit. The result can contain
 * unpaired surrogates, so preserve the code units exactly when storing or transmitting it.
 *
 * @param input - The text to compress.
 * @returns The raw string for `decompress`, or `""` for `null` input.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const packed = LZString.compress("Hi");
 * console.log(LZString.decompress(packed)); // "Hi"
 * ```
 */
export function compress(input: string | null) {
    if (input == null) return "";

    return _compress(input, 16, (a: number) => String.fromCharCode(a));
}
