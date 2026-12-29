class MinStack {
    stack: number[];
    minValue: number[];

    constructor() {
        this.stack = [];
        this.minValue = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val);
        if (this.minValue.length === 0) {
            this.minValue.push(val);
        } else {
            const last = this.minValue[this.minValue.length - 1];
            if (last >= val) {
                this.minValue.push(val);
            }
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        const value = this.stack.pop();
        const last = this.minValue[this.minValue.length - 1];
        if (last === value) {
            this.minValue.pop();
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minValue[this.minValue.length - 1];
    }
}
