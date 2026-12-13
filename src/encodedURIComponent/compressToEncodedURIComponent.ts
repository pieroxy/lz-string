/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

import { _compress } from "../_compress";
import keyStrUriSafe from "./keyStrUriSafe";

/**
 * Compresses text using letters, digits, `+` and `-` without padding.
 * Use `URLSearchParams` to preserve literal `+` signs in query parameters.
 *
 * @param input - The text to compress.
 * @returns The encoded string for `decompressFromEncodedURIComponent`, or `""` for `null` input.
 *
 * @example
 * ```ts
 * import LZString from "lz-string";
 *
 * const packed = LZString.compressToEncodedURIComponent("\ud83d\udcf8");
 * const query = new URLSearchParams({ data: packed });
 * console.log(query.toString()); // "data=rwbg%2Bdo"
 * console.log(LZString.decompressFromEncodedURIComponent(query.get("data"))); // "\ud83d\udcf8"
 * ```
 */
export function compressToEncodedURIComponent(input: string | null) {
    if (input == null) return "";

    return _compress(input, 6, (a) => keyStrUriSafe.charAt(a));
}
