/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _decompress } from "../_decompress";
import { getBaseValue } from "../getBaseValue";
import keyStrUriSafe from "./keyStrUriSafe";

/**
 * Restores text from `compressToEncodedURIComponent`. Spaces are treated as `+` signs
 * to account for query parsers that replace `+` with a space.
 *
 * @param input - The compressed parameter value after URL percent-decoding.
 * @returns The original text, `""` for `null` input, or `null` for an empty string.
 * @throws If the stream starts with an invalid two-bit code.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * console.log(LZString.decompressFromEncodedURIComponent("rwbg+do")); // "\ud83d\udcf8"
 * console.log(LZString.decompressFromEncodedURIComponent("rwbg do")); // "\ud83d\udcf8"
 * ```
 */
export function decompressFromEncodedURIComponent(input: string | null) {
    if (input == null) return "";
    if (input == "") return null;

    input = input.replace(/ /g, "+");

    return _decompress(input.length, 32, (index) => getBaseValue(keyStrUriSafe, input!.charAt(index)));
}
