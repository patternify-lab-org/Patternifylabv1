export const questionNotes: Record<string, readonly [string, string]> = {
  "Maximum Average Subarray I": [
    "Find the highest average among groups of exactly k neighbors.",
    "Slide a frame across [2, 5, 1] with room for two numbers. When [2, 5] becomes [5, 1], the 5 stays inside. Only 2 leaves and 1 enters."
  ],
  "Minimum Recolors to Get K Consecutive Black Blocks": [
    "Choose k neighboring blocks that need the fewest changes to become all black.",
    "Move a stencil with three holes over B W B B. The white blocks showing through the holes are the ones you would paint."
  ],
  "Longest Substring Without Repeating Characters": [
    "Find the longest unbroken stretch of letters with no repeats.",
    "Stretch a band around a b c. When another b enters on the right, slide the left edge past the old b. The band now holds c b."
  ],
  "Valid Palindrome": [
    "Ignoring punctuation, spaces, and letter case, check whether the text reads the same both ways.",
    "Place a finger at each end of Race car. The two r’s match, so move inward to compare the two a’s."
  ],
  "Two Sum II - Input Array Is Sorted": [
    "Find two numbers in a sorted row that add up to the target.",
    "Point at the smallest and largest numbers. If their sum is too small, slide the left finger right to try a larger number."
  ],
  "Container With Most Water": [
    "Choose two vertical lines that can hold the most water between them.",
    "Picture two walls on a flat floor. Their gap gives the width, but water spills over the shorter wall. Move that end inward to look for a taller wall."
  ],
  "Running Sum of 1d Array": [
    "At each position, report the sum of all numbers up to that point.",
    "Picture a checkout display as items costing 2, 3, and 4 are scanned. The totals you write down are 2, 5, and 9."
  ],
  "Range Sum Query - Immutable": [
    "Answer repeated questions about the sum between two positions in a fixed list.",
    "Imagine a receipt with a running total on every line. Subtract the total just before your first item from the total beside your last item."
  ],
  "Subarray Sum Equals K": [
    "Count all unbroken stretches whose numbers add up to k.",
    "Leave a running-total label at each boundary, starting with 0. If you reach 12 and need a stretch worth 5, every earlier label of 7 marks a possible start."
  ],
  "Middle of the Linked List": [
    "Find the middle node, choosing the second middle when the length is even.",
    "Imagine two walkers starting together. One advances two nodes for every one the other walks. When the fast walker finishes, the slow one is at the middle."
  ],
  "Linked List Cycle": [
    "Decide whether following the links eventually brings you back to a node.",
    "Picture two runners on a path. If it turns into a loop, the faster runner eventually catches the slower one. If the path ends, there is no loop."
  ],
  "Linked List Cycle II": [
    "Find the first node where a linked path enters its loop, if it has one.",
    "Imagine a straight trail feeding into a circular track. After the fast and slow walkers meet, send one back to the trailhead. Walking one step each, they meet again at the entrance."
  ],
  "Binary Search": [
    "Find a target in a sorted list, or report that it is missing.",
    "Open a dictionary in the middle. If the word you want comes later, close off the entire left half and repeat in the remaining pages."
  ],
  "Search Insert Position": [
    "Find the target’s index or the spot where it belongs in sorted order.",
    "Imagine filing card 5 between cards 3 and 7. Compare with the middle card each time until you find the first card at least as large as 5, or reach the end."
  ],
  "Find Minimum in Rotated Sorted Array": [
    "Find the smallest number in a sorted list whose beginning has been moved to the end.",
    "Picture [4, 5, 1, 2, 3] as two rising ramps. Compare the middle with the right end. If the middle is higher, the drop lies to its right."
  ],
  "Merge Intervals": [
    "Combine overlapping ranges into single ranges.",
    "Draw meetings from 1 to 4 and 3 to 6 on a timeline. Their ink overlaps, so one stroke from 1 to 6 covers both."
  ],
  "Insert Interval": [
    "Add one range to a sorted list of separate ranges and combine any overlaps.",
    "Lay a new strip from 2 to 7 across strips from 1 to 3 and 6 to 8. It bridges both, leaving one continuous strip from 1 to 8."
  ],
  "Non-overlapping Intervals": [
    "Remove as few ranges as possible so the rest do not overlap.",
    "Imagine choosing meetings for one room. Keeping the one that finishes earliest leaves the room free for the next meeting."
  ],
  "Next Greater Element I": [
    "For each requested number, find the first larger number to its right in the reference list.",
    "Picture a pile of unanswered cards. In [2, 1, 3], the 1 waits on top of the 2. When 3 arrives, both cards finally have an answer."
  ],
  "Daily Temperatures": [
    "For each day, count how long it takes to reach a warmer day. Use zero if none comes.",
    "Pin each waiting day to a stack. With temperatures 70, 68, 72, the last day clears both pins. Their waits were two days and one day."
  ],
  "Largest Rectangle in Histogram": [
    "Find the largest rectangle that fits beneath neighboring bars.",
    "Imagine a shelf at the top of each bar. It can stretch sideways until a shorter bar blocks it. A drop in height tells you which shelves have reached their right edge."
  ],
  "Subsets": [
    "List every group you can make from distinct items, including the empty group.",
    "Walk past three objects with a basket. At each object, the path forks into take it or leave it. Each complete path gives one basket."
  ],
  "Permutations": [
    "List every possible ordering of distinct items.",
    "Fill three chairs one at a time. After trying one seating, stand the last person back up and try another available person in that chair."
  ],
  "Combination Sum": [
    "Find groups that reach a target sum. A candidate may be used more than once.",
    "Fill a basket toward 7 using numbers such as 2 and 3. You can take another 2. If a choice overshoots, put it back. Taking numbers in a fixed order avoids counting the same basket twice."
  ]
};

