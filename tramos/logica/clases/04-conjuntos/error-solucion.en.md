---
original: de65c1c03de1
---
# What to keep from the report

1. **Keep.** nico and omar are in both workshops and are counted once: L ∪ P = {lola, nico, omar, pia, sol}, with five elements.
2. **Correct.** Checking two elements isn’t enough for a universal: you have to check all three in L. lola is in literature and isn’t in programming or drawing, so she’s a counterexample. L ⊆ P ∪ D is false, because L \ (P ∪ D) = {lola}.
3. **Keep.** P \ L = {pia, sol}. nico and omar are also in programming, but they’re in literature, so they don’t stay.
4. **Keep.** U \ L = {pia, quique, sol} and U \ P = {lola, quique}, whose intersection is {quique}. On the other side, L ∪ P leaves out only quique. It’s De Morgan’s law: being in neither is being outside L and outside P.
5. **Keep.** quique is in drawing and isn’t in literature or programming. One element of D outside L ∪ P is enough to refute the inclusion.
6. **Correct.** L ∩ P = {nico, omar}, so U \ (L ∩ P) = {lola, pia, quique, sol}, not {quique}. To leave the intersection, it’s enough to be missing from one of the two workshops. The correct equality is U \ (L ∩ P) = (U \ L) ∪ (U \ P), and both sides give {lola, pia, quique, sol}.
7. **Keep.** L ∩ D = {nico}. The only element was checked and it’s in P, so the inclusion holds.

Notice what separates point 2 from point 7. In 7, the set on the left has a single element and it was checked. In 2, two of three were checked and the universal was taken as proved. Between 4 and 6, the formula on the right is the same: what changes is whether you take the complement of a union or of an intersection. If you signed 6, work out its left side before looking at the right one.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Chapter 1, §1.2 and §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to the fictional report.
