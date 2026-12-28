class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const output = [];
        const deque = new Deque([]);

        let left = 0;
        let right = 0;

        for (let right = 0; right < nums.length; right++) {
            while (!deque.isEmpty() && deque.front() <= right - k) {
                deque.popFront();
            }

            while (!deque.isEmpty() && nums[deque.back()] <= nums[right]) {
                deque.popBack();
            }

            deque.pushBack(right);

            if (right >= k - 1) {
                output.push(nums[deque.front()]);
            }
        }

        return output
    }
}
