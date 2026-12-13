/*
 * SPDX-FileCopyrightText: 2013 Pieroxy <pieroxy@pieroxy.net>
 *
 * SPDX-License-Identifier: MIT
 */

export interface DecompressionTracker {
    val: number;
    position: number;
    index: number;
}

// Within a unit the first bit is the most significant, but codes are read least significant bit first.
const reversed = new Uint8Array(256);
for (let i = 1; i < reversed.length; i++) {
    reversed[i] = (reversed[i >> 1] >> 1) | ((i & 1) << 7);
}

export function _decompress(length: number, resetValue: number, getNextValue: (a: number) => number) {
    const unitWidth = 32 - Math.clz32(resetValue);
    const buffered = unitWidth <= 16 && resetValue === 1 << (unitWidth - 1);

    function readUnit(index: number) {
        const value = getNextValue(index);
        if (!buffered) return value;
        return ((reversed[value & 255] << 8) | reversed[(value >>> 8) & 255]) >>> (16 - unitWidth);
    }

    const data: DecompressionTracker = {
        val: readUnit(0),
        position: resetValue,
        index: 1,
    };
    let remaining = unitWidth;

    function readBits(width: number) {
        if (!buffered) {
            // Callers of _decompress can supply a custom mask.
            let bits = 0;
            for (let i = 0; i < width; i++) {
                if ((data.val & data.position) > 0) bits |= 1 << i;
                data.position >>= 1;
                if (data.position === 0) {
                    data.position = resetValue;
                    data.val = getNextValue(data.index++);
                }
            }
            return bits;
        }
        let bits = data.val >>> (unitWidth - remaining);
        // Keep the original one-unit lookahead even at an exact boundary.
        while (remaining <= width) {
            data.val = readUnit(data.index++);
            bits |= data.val << remaining;
            remaining += unitWidth;
        }
        remaining -= width;
        return bits & ((1 << width) - 1);
    }

    const first = readBits(2);
    if (first === 2) return "";
    if (first === 3) throw new Error("No character found");

    let w = String.fromCharCode(readBits(first === 0 ? 8 : 16));
    const dictionary = ["0", "1", "2", w];
    const result = [w];

    for (;;) {
        if (data.index > length) return "";

        // The next code must be wide enough to reference dictionary.length itself.
        const code = readBits(32 - Math.clz32(dictionary.length));
        let entry: string;
        if (code < 2) {
            entry = String.fromCharCode(readBits(code === 0 ? 8 : 16));
            dictionary.push(entry);
        } else if (code === 2) {
            return result.join("");
        } else if (code === dictionary.length) {
            entry = w + w.charAt(0);
        } else if (code > dictionary.length) {
            return null;
        } else {
            entry = dictionary[code];
        }
        result.push(entry);
        dictionary.push(w + entry.charAt(0));
        w = entry;
    }
}
