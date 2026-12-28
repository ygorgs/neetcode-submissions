class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack: string[] = [];

        const pairs = new Map<string, string>([
            [")", "("],
            ["]", "["],
            ["}", "{"],
        ]);

        for (const char of s) {
            if ("([{".includes(char)) {
                stack.push(char);
            } else {
                const expected = pairs.get(char);

                if (stack.pop() !== expected) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
