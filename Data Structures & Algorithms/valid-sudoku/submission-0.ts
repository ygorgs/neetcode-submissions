class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const line = new Map<string, Set<string>>();
        const column = new Map<string, Set<string>>();
        const box = new Map<string, Set<string>>();

        for (let i = 0;  i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                let value = board[i][j];

                if(value === ".") {
                    continue;
                }

                // line
                let lineKey = `${i}`;
                let lineSet = line.get(lineKey) ?? new Set<string>();
                if (lineSet.has(value)) {
                    return false;
                }
                lineSet.add(value);
                line.set(lineKey, lineSet);

                // column
                let columnKey = `${j}`;
                let colSet = column.get(columnKey) ?? new Set<string>();
                if (colSet.has(value)) {
                    return false;
                }
                colSet.add(value);
                column.set(columnKey, colSet);

                // box
                let boxKey = `${Math.floor(i / 3)}${Math.floor(j / 3)}`;
                let boxSet = box.get(boxKey) ?? new Set<string>();
                if (boxSet.has(value)) {
                    return false;
                }
                boxSet.add(value);
                box.set(boxKey, boxSet);
            }
        }

        return true;
    }
}
