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

        const isSameFrequency = (wordMap: Map<string, number>, windowMap: Map<string, number>) => {
            for (const key of wordMap.keys()) {
                if (!(wordMap.get(key) === windowMap.get(key))) {
                    return false;
                }
            }
            return true;
        };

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
            if (isSameFrequency(wordMap, windowMap)) {
                return true;
            }

            // Não existe uma próxima janela
            if (right === s2.length - 1) {
                break;
            }

            // Remove o caractere que saiu da janela
            const outgoing = s2[left];
            const count = (windowMap.get(outgoing) ?? 0) - 1;

            if (count === 0) {
                windowMap.delete(outgoing);
            } else {
                windowMap.set(outgoing, count);
            }

            left++;
            right++;

            // Adiciona o novo caractere
            const incoming = s2[right];
            windowMap.set(incoming, (windowMap.get(incoming) ?? 0) + 1);
        }

        return false;
    }
}
