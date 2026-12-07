import type { Walkthrough } from "./CodeWalkthrough";

const foundationWalkthroughs = {
  "arrays": {
    title: "Richest Customer Wealth",
    example: "Try [[2, 5], [4, 1], [3, 6]]. Each row belongs to one customer. The row totals are 7, 5, and 9. Return 9.",
    steps: [
      ["Give the best total a place to live","accounts is an array of rows. Each row holds one customer's balances. Start richest at 0 because the balances are nonnegative."],
      ["Visit one customer at a time","The outer loop gets one customer's row. Reset wealth to zero inside that loop so every customer starts with a separate total."],
      ["Add the balances in this row","The inner loop reads one balance at a time. Add it to wealth until the whole row has been counted."],
      ["Compare the complete total","After finishing the row, keep the larger of this customer's total and richest. Return richest after processing all the rows."],
    ],
    lines: [
      [1,"class Solution {"],
      [1,"    public int maximumWealth(int[][] accounts) {"],
      [1,"        int richest = 0;"],
      [2,"        for (int[] customer : accounts) {"],
      [2,"            // Keep each customer's total separate."],
      [2,"            int wealth = 0;"],
      [3,"            for (int balance : customer) {"],
      [3,"                wealth += balance;"],
      [3,"            }"],
      [4,"            // Compare only after all balances in the row are counted."],
      [4,"            richest = Math.max(richest, wealth);"],
      [2,"        }"],
      [4,"        return richest;"],
      [1,"    }"],
      [1,"}"],
    ],
  },
  "linear-search": {
    title: "Maximum Consecutive Ones",
    example: "Try [1, 1, 0, 1, 1, 1]. The zero ends the first run at length 2. The final run reaches 3, so return 3.",
    steps: [
      ["Keep the current run and the best run","run counts consecutive ones ending at the current position. best remembers the longest run seen anywhere. Both start at zero."],
      ["Read values in order and extend on a one","Walk through the array once. When the value is 1, extend the current run by one."],
      ["Reset when a zero breaks the run","A zero separates two stretches of ones. Set run to zero so the next stretch starts fresh."],
      ["Check the best after every value","A new record could happen on the very last value. Compare run with best inside the loop and return best after the scan."],
    ],
    lines: [
      [1,"class Solution {"],
      [1,"    public int findMaxConsecutiveOnes(int[] nums) {"],
      [1,"        int run = 0;"],
      [1,"        int best = 0;"],
      [2,"        for (int value : nums) {"],
      [2,"            if (value == 1) {"],
      [2,"                run++;"],
      [3,"            } else {"],
      [3,"                // Ones on opposite sides of a zero are separate runs."],
      [3,"                run = 0;"],
      [2,"            }"],
      [4,"            best = Math.max(best, run);"],
      [2,"        }"],
      [4,"        return best;"],
      [1,"    }"],
      [1,"}"],
    ],
  },
} satisfies Record<string, Walkthrough>;

export default foundationWalkthroughs;
