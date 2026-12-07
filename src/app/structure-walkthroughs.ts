import type { Walkthrough } from "./CodeWalkthrough";

const structureWalkthroughs = {
  "lists": {
    title: "Reverse Linked List",
    example: "Try 1 → 2 → 3. Save 2 before pointing 1 back to null. Then point 2 at 1, and 3 at 2. Return 3, the new head.",
    steps: [
      ["Name the input and output","LeetCode gives you the head and the ListNode class. Each node has a next reference. Return the new head after reversing those references."],
      ["Track two parts of the list","previous is the head of the reversed part, which starts empty. current is the first node we still need to reverse."],
      ["Save the way forward, then reverse one link","Before changing current.next, save it in next. Otherwise you lose your way to the rest of the list. You can now point current backward to previous."],
      ["Advance both references and return the new head","The node you just reversed becomes previous. Continue from the saved next node. When current is null, previous is the new head. An empty list returns null."],
    ],
    lines: [
      [1,"class Solution {"],
      [1,"    public ListNode reverseList(ListNode head) {"],
      [2,"        ListNode previous = null;"],
      [2,"        ListNode current = head;"],
      [3,"        while (current != null) {"],
      [3,"            // Keep access to the untouched nodes before replacing the link."],
      [3,"            ListNode next = current.next;"],
      [3,"            current.next = previous;"],
      [4,"            previous = current;"],
      [4,"            current = next;"],
      [3,"        }"],
      [4,"        return previous;"],
      [1,"    }"],
      [1,"}"],
    ],
  },
} satisfies Record<string, Walkthrough>;

export default structureWalkthroughs;
