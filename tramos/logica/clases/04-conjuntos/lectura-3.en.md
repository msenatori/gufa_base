---
original: a8cad0ec577f
---
# Decide with two servers

To answer a question about finite sets, follow these steps.

1. **Write each set by listing it**, with all its elements between braces. If an element repeats, write it down once.
2. **For an operation, go through the elements one at a time** and apply its connective: ∧ for the intersection, ∨ for the union and “is in the first and not in the second” for the difference. With many elements, build a membership table.
3. **For an inclusion A ⊆ B, look for an element of A outside B.** If you find one, name it. If not, explain how you checked every element of A.
4. **To count a union, don’t add without looking.** Check which elements are in both sets and count them only once: |A ∪ B| = |A| + |B| − |A ∩ B|.

Always write which element decides each answer. That way someone else can check it without redoing everything.

## Try it without a model

Imagine two test servers, north and south, with these open ports.

- G: open ports on north. G = {22, 80, 443, 3306}.
- H: open ports on south. H = {80, 443, 8080}.

Decide on paper and write down which port decides each answer.

1. G ∩ H
2. G \ H and H \ G
3. Does H ⊆ G hold?
4. |G ∪ H|, the number of elements in the union

Then imagine that south closes port 8080. Decide question 3 again. Save your answers before the check.

## Takeaways

- A set is defined by its elements: order and repetitions don’t count.
- Intersection, union and difference are worked out element by element with ∧, ∨ and “and not.”
- A ⊆ B is a universal with an arrow: an element of A outside B refutes it, and the empty set is included in every set.
- Difference and inclusion depend on the order: A \ B isn’t B \ A, and A ⊆ B isn’t B ⊆ A.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Chapter 1, §1.2 and §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The definitions were turned into a procedure by hand with a fictional case.
