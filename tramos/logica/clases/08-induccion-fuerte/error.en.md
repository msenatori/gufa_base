---
original: af042998744a
---
# Would you sign this report? (20 min)

**Allowed help:** none. Read the fictional report on a proof by strong induction. It contains **two wrong claims**. Before reviewing, mark which ones you would sign. For each one you reject, give the number, the case or the line that refutes it and write a correction. Also defend the ones you keep.

A classmate reviewed this proof: with 5- and 6-credit tokens you can pay any amount n ≥ 20. The base cases are 20 to 24, and the step, for k + 1 ≥ 25, pays k + 1 − 5 and adds a 5-credit token.

## Review report

1. P(n) is "you can pay exactly n credits with 5- and 6-credit tokens," and the claim is P(n) for every n ≥ 20.
2. You can't pay 19 credits: taking away 0, 1, 2 or 3 six-credit tokens leaves 19, 13, 7 and 1, and none of those four amounts is a multiple of 5.
3. The base cases hold: 20 = 5 · 4, 21 = 5 · 3 + 6, 22 = 5 · 2 + 6 · 2, 23 = 5 + 6 · 3 and 24 = 6 · 4.
4. For k + 1 ≥ 25, the case the step uses, k + 1 − 5, is between 20 and k, so the strong hypothesis covers it.
5. If the step added a 6-credit token instead of a 5-credit one, the same five base cases, from 20 to 24, would be enough.
6. With a single base case, P(20), and the same step, 20, 25, 30 and so on would be proved, the multiples of 5 from 20 on, and nothing else.
7. Since the step builds each amount from a single earlier amount, the proof shows that each amount from 20 on can be paid in only one way.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to a fictional report.
