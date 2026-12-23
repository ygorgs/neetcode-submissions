class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (s.length < t.length) {
            return "";
        }

        const isValidWindow = (targetMap: Map<string, number>, windowMap: Map<string, number>) => {
            for (const key of targetMap.keys()) {
                if ((windowMap.get(key) ?? 0) < (targetMap.get(key) ?? 0)) {
                    return false;
                }
            }
            return true;
        };

        const targetMap = new Map<string, number>();
        const windowMap = new Map<string, number>();

        for (const letter of t) {
            targetMap.set(letter, (targetMap.get(letter) ?? 0) + 1);
        }

        let shortestSubString = "";
        let minLength = Infinity;
        let left = 0;

        for (let right = 0; right < s.length; right++) {
            const incoming = s[right];
            windowMap.set(incoming, (windowMap.get(incoming) ?? 0) + 1);

            while (isValidWindow(targetMap, windowMap)) {
                const currentLength = right - left + 1;

                if (currentLength < minLength) {
                    minLength = currentLength;
                    shortestSubString = s.substring(left, right + 1);
                }

                const outgoing = s[left];
                const count = (windowMap.get(outgoing) ?? 0) - 1;

                if (count === 0) {
                    windowMap.delete(outgoing);
                } else {
                    windowMap.set(outgoing, count);
                }

                left++;
            }
        }

        return shortestSubString;
    }
}
