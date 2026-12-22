class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) {
            return false;
        }

        const wordMap = new Map<string, number>();
        const windowMap = new Map<string, number>();

        for (const letter of s1) {
            const value = wordMap.get(letter) ?? 0;
            wordMap.set(letter, value + 1);
        }

        for (let i = 0; i < s1.length; i++) {
            const val = windowMap.get(s2[i]) ?? 0;
            windowMap.set(s2[i], val + 1);
        }

        let left = 0;
        let right = s1.length - 1;

        while (right < s2.length) {
            if (this.isSameFrequency(wordMap, windowMap)) {
                return true;
            } else {
                windowMap.set(s2[left], windowMap.get(s2[left]) - 1);
                left++;
                right++;
                windowMap.set(s2[right], windowMap.get(s2[right]) ? windowMap.get(s2[right]) + 1 : 1);
            }
        }

        return false;
    }

    isSameFrequency(wordMap: Map<string, number>, windowMap: Map<string, number>) {
        for (const key of wordMap.keys()) {
            if (!(wordMap.get(key) === windowMap.get(key))) {
                return false;
            }
        }
        return true;
    }
}
