---
original: 0afc19bd7aa7
---
# What to keep from the report

1. **Keep.** The set has 4 elements, so there are 4 · 4 = 16 possible pairs, and L lists 7.
2. **Keep.** One pair without its way back is enough to refute symmetry, and (2, 3) is one. (4, 3) works too.
3. **Keep.** If (x, y) is in L, its way back (y, x) is in L⁻¹. If (x, y) is in L⁻¹, then (y, x) is in L. So every pair of the union has its way back in the union.
4. **Keep.** One path without a shortcut is enough: 1 → 2 → 3 requires (1, 3), which isn’t there.
5. **Correct.** Reflexivity requires the loop of **every** element of the set, and (4, 4) is missing. Neither L nor L⁻¹ has it: 4 appears only in (4, 3) and, turned around, in (3, 4). What’s correct is that L ∪ L⁻¹ isn’t reflexive, and (4, 4) shows it.
6. **Correct.** “L is transitive” is a universal with an arrow. Its negation is an existential with the arrow negated: there exist x, y, z such that (x, y) and (y, z) are in L and (x, z) isn’t. The report’s sentence says something else, much stronger: that no path has a shortcut. That sentence is also false for L, because 1 → 2 → 1 has its shortcut, (1, 1). The correct negation, on the other hand, is true, with the path from item 4.
7. **Keep.** When (1, 3) is added, the path 1 → 2 → 3 has its shortcut. The new paths are 1 → 3 → 3, 1 → 1 → 3 and 2 → 1 → 3, which require (1, 3), (1, 3) and (2, 3). All three are there.

Notice what separates item 5 from item 3. Both talk about L ∪ L⁻¹, but turning the pairs around makes ways back, not loops: the union is always symmetric and is reflexive only if L already had all the loops. Between 4 and 6 lies the difference between showing a counterexample and negating the universal wrong. If you signed 6, test it with L: one path with a shortcut is enough to make the report’s sentence false.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 and §2.7, and of P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html), both [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to the fictional report.
