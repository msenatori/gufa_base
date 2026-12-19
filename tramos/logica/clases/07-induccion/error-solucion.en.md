---
original: 106678570889
---
# What to keep from the report

1. **Keep.** P(3), for example, says 1 + 4 + 7 = 3 · 8/2, and both sides come to 12. The “for every n” goes in the conclusion, not inside P(n).
2. **Keep.** 1 = 1 · 2/2: the base case holds, and it’s the first n of the claim.
3. **Keep.** The hypothesis is the antecedent of the conditional in the step, for one k. Assuming the formula for every n would be assuming what has to be proved.
4. **Keep.** The nth term is 3n − 2, so the one for n = k + 1 is 3(k + 1) − 2 = 3k + 1, and the right side of P(k + 1) is (k + 1)(3(k + 1) − 1)/2 = (k + 1)(3k + 2)/2.
5. **Keep.** 3k² − k + 6k + 2 = 3k² + 5k + 2 = (k + 1)(3k + 2). With k = 2 you can check it: 5 + 7 = 12 = 3 · 8/2.
6. **Correct.** From P(2), the step gives P(3), P(4) and onward, but it never goes back: P(1) would be left unproved. What’s right is that with base case P(2) you prove P(n) for every n ≥ 2. For every n ≥ 1 you need P(1), which holds.
7. **Correct.** 100 is the last term, not n. Since 3n − 2 = 100 gives n = 34, the sum is 34 · 101/2 = 1717. With n = 100, the formula adds up to 3 · 100 − 2 = 298. What’s right is 1 + 4 + 7 + ⋯ + 100 = 1717.

Look at what sets 6 apart from 2. Both are about the base case, but 6 takes for granted that the chain also goes backward, and the step only goes from k to k + 1. Item 7 looks like 4: in both you have to know which term goes with each n. Item 4 works it out, and 7 mixes up the value of the last term with the number of terms. If you signed 7, write the first four terms with their n next to them.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to the fictional report.
