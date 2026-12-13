/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _decompress } from "../_decompress";
import { getBaseValue } from "../getBaseValue";
import keyStrBase64 from "./keyStrBase64";

/**
 * Restores text from an LZ-String Base64 stream.
 *
 * @param input - The string produced by `compressToBase64`, including any padding.
 * @returns The original text, `""` for `null` input, or `null` for an empty string.
 * @throws If the stream starts with an invalid two-bit code.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * console.log(LZString.decompressFromBase64("Q===")); // ""
 * console.log(LZString.decompressFromBase64("")); // null
 * ```
 */
export function decompressFromBase64(input: string | null) {
    if (input == null) return "";
    if (input == "") return null;

    return _decompress(input.length, 32, (index) => getBaseValue(keyStrBase64, input.charAt(index)));
}
