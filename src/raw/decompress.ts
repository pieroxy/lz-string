/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _decompress } from "../_decompress";

/**
 * Restores text from the raw 16-bit string produced by `compress`.
 *
 * @param compressed - The compressed string with its original code units intact.
 * @returns The original text, `""` for `null` input, or `null` for an empty string.
 * @throws If the stream starts with an invalid two-bit code.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * console.log(LZString.decompress("\u0484\ub200")); // "Hi"
 * ```
 */
export function decompress(compressed: string | null) {
    if (compressed == null) return "";
    if (compressed == "") return null;

    return _decompress(compressed.length, 32768, (index) => compressed.charCodeAt(index));
}
