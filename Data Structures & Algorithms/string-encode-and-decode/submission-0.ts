class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let result = "";

        for (const word of strs) {
            result += `${word.length}#${word}`;
        }

        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const result: string[] = [];
        let i = 0;

        while (i < str.length) {
            const delimiter = str.indexOf("#", i);
            const length = Number(str.slice(i, delimiter));

            const start = delimiter + 1;
            const word = str.slice(start, start + length);

            result.push(word);
            i = start + length;
        }

        return result;
    }
}
