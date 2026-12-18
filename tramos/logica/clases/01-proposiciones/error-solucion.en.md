---
original: f27d486304fe
---
# Two misleading matches

**3.** In FT, $\neg A \lor B$ gives T and $\neg(A \lor B)$ gives F. In the first formula, A being false is enough. In the second, B makes the disjunction true before you negate it. One correction is $\neg(A \lor B) = \neg A \land \neg B$, where the equals sign means the outputs agree.

**5.** In TT the first expression gives F because it requires $\neg B$, while A is T. The expression agrees with $A \land \neg B$. When B is true, both expressions are false. When B is false, both take the value of A.

**1.** In TT the conjunction gives T and its negation gives F. Both negated inputs are false, so their disjunction also gives F. In TF, FT and FF at least one input is false. That makes both the negation of the conjunction and the disjunction of the negations true.

**2.** FF is the only row where both inputs are false. In TT, TF and FT at least one is true, so the disjunction gives T.

**4.** With B true, the inner disjunction gives T. The outer conjunction gives T in TT and F in FT. Moving between those rows in either direction changes the output.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The fictional report was checked using rows that distinguish the formulas.
