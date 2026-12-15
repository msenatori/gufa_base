---
original: f9aa1f9af99e
---
# The missing proof

**D fails at the look-back step.** Write the two chains the report promises:

- 12 → 15 → 18 → …
- 13 → 16 → 19 → …

They already skipped 14 and will only grow. This refutes coverage by those chains, **not** the possibility of paying 14. Nor does it refute 11 being the largest impossible amount.

Repair the plan: 12 = 4 × 3, 13 = 7 + 2 × 3 and **14 = 7 + 7**. Now we have three neighbors. Adding a 3-cent stamp to each gives the next three without gaps. Repeat as often as needed: every integer from 12 belongs to one such block.

A exhausts the options: 2 × 7 = 14 exceeds 11. B rules out zero 7-cent stamps because 9 < 11 < 12. C rules out one because 3 < 4 < 6. Both sets of bounds are consecutive multiples of 3. D’s claim about the two chains is false. The overall conclusion is true: 11 is the largest impossible amount because we ruled it out and the three chains cover every larger amount. E requires less: one example proves possibility, not coverage of every amount. F states both requirements for a maximum: without the first, 11 might be possible; without the second, a larger amount might be impossible. It does not claim any particular method meets them.

On your sheet, mark whether the number, the reason or both changed. Describe the first case that made you reconsider.

**Sources: open after the final check.**

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Added analysis of the justification.
