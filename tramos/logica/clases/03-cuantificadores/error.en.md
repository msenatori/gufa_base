---
original: 35fe05895efc
---
# Would you sign this report? (20 min)

**Allowed help:** none. Read the fictional report on the classrooms of a school. It contains **two wrong claims**. Before calculating, mark which claims you’d sign. For each one you reject, give the classroom or the interpretation that refutes it and write a correction. Also defend the ones you keep.

The school has four classrooms, numbered 1 to 4. P(x) means classroom x has a projector. U(x), that it’s in use today.

| Classroom | P(x) | U(x) |
|---|---|---|
| 1 | T | T |
| 2 | T | F |
| 3 | F | T |
| 4 | F | F |

## Inspection report

1. “Every classroom in use has a projector” is written ∀x (U(x) → P(x)). It’s false, and classroom 3 is enough to show it.
2. The negation of the claim in point 1 is “No classroom in use has a projector,” ∀x (U(x) → ¬P(x)).
3. “Some classroom with a projector isn’t in use,” ∃x (P(x) ∧ ¬U(x)), is false: classroom 1 has a projector and is in use.
4. ∃x (U(x) → P(x)) is true in the table, but that doesn’t prove there’s a classroom in use with a projector. Classroom 4 already makes it true.
5. If tomorrow no classroom is used, ∀x (U(x) → P(x)) becomes true.
6. The negation of ∃x (U(x) ∧ ¬P(x)) is ∀x (U(x) → P(x)). They can’t have the same value in any table.
7. To show that ∀x (P(x) ∨ U(x)) is false, classroom 4 is enough.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §§24.1–24.2](https://forallx.openlogicproject.org/html/Ch24.html) and [Chapter 31](https://forallx.openlogicproject.org/html/Ch31.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A fictional report was created to compare quantified claims.
