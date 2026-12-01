# Visual DSA build checkpoints

## Agreed website

- Start in Foundations. Keep all four stages accessible and track topic completion and the last topic per stage in the browser.
- Use Striver’s A2Z and interview pattern sheets to guide the topic order.
- Reuse the source animations. Put the current explanation to the left of the animation and the step controls beneath it. Keep pseudocode in its own panel. Change only the visual presentation of the animation through color and stripe styles.
- Curate a small set of LeetCode problems per topic. Each opens a short original explanation and a concrete visual hint. Keep space for solutions and retain the existing guided walkthroughs.
- Accept problem additions as individual files through reviewed pull requests. Keep application code in the existing Next.js project.

## Resume details

- Working branch: `feat/four-stage-learning-path`.
- Curriculum: `src/app/curriculum.json`. Source step text and pseudocode: `src/app/lesson-cards.json`.
- Animation shell: `public/atlas-lessons/player.html`. Reuse the existing iframe within a topic and click its native step controls to preserve animation state.
- Contributor files: `content/roadmap/<topic-id>/*.json`. Progress storage: `visual-dsa:roadmap:v1`.
- Verify with `npm run check` and `npm run build`. A browser pass should cover opening Foundations, jumping between nonadjacent animation steps, expanding a question, completing a topic, and finding it again after reload.

## Checkpoints

- [x] Pin the local player and import the 48 selected lesson cards.
- [x] Build the four-stage Learn view with topic navigation, three starter questions per topic, and browser-local completion and resume controls.
- [x] Add the standalone Practice, Progress, and Contribute pages and validate roadmap files in existing CI.
- [x] Guard the player controls during initial load. Verify steps 1 → 4 → 2 across all 48 animations in the production build.
- [x] Verify Foundations, browser-local completion, 63 practice entries, question expansion, and the Sorting layout at 390 px. The production build and all 22 automated tests passed.

## Delivery

Push this checkpoint to origin and review the branch before merging. The baseline has three
questions per topic. New solutions can be added independently through the question files.

## Curriculum and pattern-recognition expansion

1. Foundations first. Teach linear scanning and recursion explicitly. Keep basic sorting (selection, insertion, bubble) visible before merge and quicksort.
2. Placement essentials next. Keep the existing array, list, stack, heap, tree, graph, greedy and DP lessons. Surface each named pattern in a single guide.
3. Add patterns with distinct use cases. Teach Cyclic Sort after basic arrays, Two Heaps after Top K, Trie after trees, Union-Find after graph traversal, and Dijkstra after unweighted BFS.
4. Teach transfer. Use worked comparisons on the same prompt and explain when the answer changes with ordering, contiguity, negative values, weights or streaming input.
5. Verify topic links, practice hints and original traces, then push the checkpoint commits.

Audit references: Striver’s A2Z sheet and MIT 6.006. The ordering is a recommended
starting sequence for beginner placement preparation.

- [x] Audit coverage and prioritize the expansion.
- [x] Add seven topics, eight visual lessons, and 21 questions. Linear search, bubble sort, and cyclic sort use original traces.
- [x] Build the Pattern Guide at /pattern-guide with eight worked comparisons, 27 pattern entries, links to lessons and checked topic IDs.
- [x] Verify navigation, question lists, all eight new visual lessons, and mobile overflow in the production browser. Build and all 22 automated tests passed.

## Learn sidebar

- [x] Expand stages in the sidebar, one at a time. Keep a stage overview link and highlight the current topic.
- [x] Verify all six Foundations topic links, keyboard operation, a direct topic selection, mobile width, and reduced motion.

## Guess-first Pattern Guide

- [x] Give each of the eight comparisons a short prompt and optional named guess. Keep the worked explanation and lesson links behind a disclosure.
- [x] Check the Arrays and strings jump, default hidden answers, keyboard reveal, retained input, and mobile layout.
