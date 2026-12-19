---
original: 4cd7dd3a6429
---
# Would you sign this report? (20 min)

**Allowed help:** none. Read the fictional report on a proof by induction. It contains **two wrong claims**. Before checking, mark which ones you’d sign. For each one you reject, give the number, the case or the line that refutes it and write a correction. Also defend the ones you keep.

A colleague checked this proof: for every n ≥ 1,

$$
1 + 4 + 7 + \cdots + (3n - 2) = \frac{n(3n - 1)}{2}.
$$

## Check report

1. P(n) is “1 + 4 + 7 + ⋯ + (3n − 2) = n(3n − 1)/2,” with no “for every n” inside it: each P(n) is about a single n.
2. The base case is P(1): on the left there’s a single term, 1, and on the right, 1 · (3 · 1 − 1)/2 = 1.
3. In the step, P(k) is assumed for an arbitrary k ≥ 1. It isn’t assumed that the formula holds for every n, which is what has to be proved.
4. P(k + 1) says 1 + 4 + ⋯ + (3k − 2) + (3k + 1) = (k + 1)(3k + 2)/2: the last term is 3(k + 1) − 2.
5. Adding 3k + 1 to both sides of P(k) gives k(3k − 1)/2 + 3k + 1 = (3k² + 5k + 2)/2 = (k + 1)(3k + 2)/2, which is P(k + 1).
6. The base case could have been P(2): since the step holds for every k ≥ 1, P(n) for every n ≥ 1 still follows from P(2).
7. With the formula, the sum 1 + 4 + 7 + ⋯ + 100 comes to 100 · 299/2 = 14,950.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to a fictional report.
