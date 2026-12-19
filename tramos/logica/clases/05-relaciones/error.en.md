---
original: 83f945e6905f
---
# Would you sign this report? (20 min)

**Allowed help:** none. Read the fictional report on a relation on a set of four numbers. It contains **two wrong claims**. Before checking, mark which ones you’d sign. For each one you reject, give the pair, the path or the element that refutes it and write a correction. Also defend the ones you keep.

A colleague checked this relation L on the set {1, 2, 3, 4}.

$$
L = \{(1, 1),\ (1, 2),\ (2, 1),\ (2, 2),\ (2, 3),\ (3, 3),\ (4, 3)\}
$$

## Check report

1. L has 7 of the 16 possible pairs.
2. L isn’t symmetric: (2, 3) is in L and (3, 2) isn’t.
3. L ∪ L⁻¹ is symmetric, whatever L is: each pair of L has its way back in L⁻¹, and each pair of L⁻¹ has it in L.
4. L isn’t transitive: (1, 2) and (2, 3) are in L and (1, 3) isn’t.
5. L ∪ L⁻¹ is reflexive, because L already had the loops (1, 1), (2, 2) and (3, 3).
6. The negation of “L is transitive” is: for all x, y, z, if (x, y) and (y, z) are in L, then (x, z) isn’t in L.
7. If (1, 3) is added, L becomes transitive: the only path without a shortcut was 1 → 2 → 3, and the new paths that use (1, 3) already have theirs.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 and §2.7, and of P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html), both [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to a fictional report.
