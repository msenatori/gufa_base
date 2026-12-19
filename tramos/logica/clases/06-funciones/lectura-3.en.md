---
original: 60ec0085c6d7
---
# Decide with the on-call shifts

To decide what a finite relation between two sets is, follow these steps.

1. **Fix the domain and the codomain.** The same list of pairs can be surjective with one codomain and not with another.
2. **Is it a function?** Go through the rows. If one is empty or has two ✓, name it and stop: injective and surjective are words for functions.
3. **Injective?** Go through the columns. If one has two ✓, name the two elements that collide.
4. **Surjective?** Look for an empty column. If there isn’t one, say that you went through all of them.
5. **Does it have an inverse?** Only if it’s bijective. If it isn’t, say which condition fails for f⁻¹ and at which element.

Always write down the row, the column or the preimage that decides each answer. That way someone else can check it with the table.

## Try it without a model

Imagine a lab that sets up a week of on-call shifts. The people are G = {Inés, Joel, Lía, Mora} and the days, D = {Mon, Tue, Wed, Thu, Fri}. The roster, which we call shift, assigns each person a day.

| person | day |
|---|---|
| Inés | Tue |
| Joel | Mon |
| Lía | Thu |
| Mora | Tue |

Decide on paper and write down which row, which column or which preimage decides each answer.

1. Is shift a function from G to D?
2. Is it injective? Is it surjective?
3. Does it have an inverse?

Then imagine two changes at once: Mora moves to Wednesday and Friday stops being an on-call day, so the week becomes {Mon, Tue, Wed, Thu}. Decide 2 and 3 again. If there is an inverse, write it as a set of pairs. Save your answers before the check.

## Takeaways

- A relation from A to B is a function if every element of A has exactly one image: an element with no image or with two is enough to refute it.
- Two elements sharing an image doesn’t break a function: it makes it not injective.
- Injective is “every column with at most one ✓” and surjective, “every column with at least one.” The inverse is a function only if both hold.
- If the domain has more elements than the codomain, there is always a collision.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.2 (Definitions 3.8, 3.9 and 3.11), §3.3 (Proposition 3.13) and §3.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The definitions were turned into a procedure by hand, with our own fictional case.
