import type { Walkthrough } from "./CodeWalkthrough";

const interviewWalkthroughs = {
  "sliding-window": {
    title: "Maximum Average Subarray I",
    example: "Try [1, 12, -5, -6, 50, 3] with k = 4. The first window sums to 2. Slide once: subtract 1 and add 50 to get 51. That is the best sum, so the answer is 51 ÷ 4 = 12.75.",
    steps: [
      ["Name the inputs", "nums is the array. k is the exact number of neighboring values we need. Return a double because the average may have a fractional part."],
      ["Add the first k numbers", "Start with the first window, at indices 0 through k - 1. Save its sum as the best so far. Starting the best at zero would give a wrong answer when every window is negative."],
      ["Slide and update the sum", "right is the index entering the window. The value at right - k leaves. Subtract the outgoing value and add the incoming one. The k - 1 numbers in the overlap are already counted."],
      ["Keep the largest sum", "After each slide, compare the whole window's sum with the best seen so far. Every window has the same positive length, so the largest sum also gives the largest average."],
      ["Divide once at the end", "Convert the best sum to a double before dividing by k so Java keeps the fractional part. If k equals the array length, the first window is the only one and the slide loop never runs."],
    ],
    lines: [
      [1, "class Solution {"],
      [1, "    public double findMaxAverage(int[] nums, int k) {"],
      [2, "        // Build the first complete window before comparing sums."],
      [2, "        int windowSum = 0;"],
      [2, "        for (int i = 0; i < k; i++) {"],
      [2, "            windowSum += nums[i];"],
      [2, "        }"],
      [2, ""],
      [2, "        // A real window gives a valid starting answer even if all sums are negative."],
      [2, "        int bestSum = windowSum;"],
      [3, "        for (int right = k; right < nums.length; right++) {"],
      [3, "            // The middle values stay in the window, so only the two ends change."],
      [3, "            int outgoing = nums[right - k];"],
      [3, "            int incoming = nums[right];"],
      [3, "            windowSum = windowSum - outgoing + incoming;"],
      [4, "            // Compare only after the new window is complete."],
      [4, "            if (windowSum > bestSum) {"],
      [4, "                bestSum = windowSum;"],
      [4, "            }"],
      [3, "        }"],
      [5, "        // Cast before dividing so 51 / 4 becomes 12.75 in Java."],
      [5, "        return (double) bestSum / k;"],
      [1, "    }"],
      [1, "}"],
    ],
  },
} satisfies Record<string, Walkthrough>;

export default interviewWalkthroughs;
