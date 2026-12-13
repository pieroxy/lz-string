/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { decompress } from "../raw/decompress";
import { convertFromUint8Array } from "./utils";

/**
 * Restores text from compressed bytes in big-endian order. If the array has an odd
 * length, the last byte forms the high byte of a code unit with a zero low byte.
 *
 * @param compressed - The bytes produced by `compressToUint8Array` or an equivalent stream.
 * @returns The original text, `""` for `null` input, or `null` for an empty array.
 * @throws If the stream starts with an invalid two-bit code.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const bytes = Uint8Array.of(4, 132, 178, 0);
 * console.log(LZString.decompressFromUint8Array(bytes)); // "Hi"
 * console.log(LZString.decompressFromUint8Array(bytes.slice(0, 3))); // "Hi"
 * ```
 */
export function decompressFromUint8Array(compressed: Uint8Array | null): string | null {
    if (compressed === null || compressed === undefined) {
        return decompress(compressed);
    } else {
        return decompress(convertFromUint8Array(compressed));
    }
}
