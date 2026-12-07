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
} satisfies Record<string, Walkthrough>;

export default foundationWalkthroughs;
