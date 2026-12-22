class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows = Array.from({ length: 9 }, () => new Set<string>());
        const cols = Array.from({ length: 9 }, () => new Set<string>());
        const boxes = Array.from({ length: 9 }, () => new Set<string>());

        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const value = board[i][j];

                if (value === ".") {
                    continue;
                }

                // Identifica o bloco 3x3
                const boxIndex = Math.floor(i / 3) * 3 + Math.floor(j / 3);

                // Verifica duplicados
                if (
                    rows[i].has(value) ||
                    cols[j].has(value) ||
                    boxes[boxIndex].has(value)
                ) {
                    return false;
                }

                // Registra o valor nas três estruturas
                rows[i].add(value);
                cols[j].add(value);
                boxes[boxIndex].add(value);
            }
        }

        return true;
    }
}
