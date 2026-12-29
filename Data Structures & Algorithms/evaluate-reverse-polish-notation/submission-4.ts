class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const stack: number[] = [];

        for (const token of tokens) {
            const value = Number(token);
            if (Number.isNaN(value)) {
                const secondVal = stack.pop();
                const firstVal = stack.pop();
                switch (token) {
                    case "+":
                        stack.push(firstVal + secondVal);
                        break;
                    case "-":
                        stack.push(firstVal - secondVal);
                        break;
                    case "*":
                        stack.push(firstVal * secondVal);
                        break;
                    default:
                        stack.push(Math.trunc(firstVal / secondVal));
                }
            } else {
                stack.push(value);
            }
        }

        return stack.pop()!;
    }
}
