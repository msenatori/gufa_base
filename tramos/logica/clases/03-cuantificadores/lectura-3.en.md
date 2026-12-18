---
original: 5b735208758b
---
# Decide in a new table

To decide the value of a quantified claim in a finite domain, follow these steps.

1. **Find the main operation.** In ∀x P(x) → Q(a) the arrow is the main connective, and the universal is only its antecedent. In ∀x (P(x) → Q(a)) the universal is the main connective, and the arrow is worked out once per object. The parentheses decide what the quantifier covers.
2. **Make a column for the inside part.** Put each name in place of x and work out the value object by object, like a row in a table.
3. **If a universal is the main connective**, look for a counterexample. If there isn’t one, explain how you checked every object.
4. **If an existential is the main connective**, look for a witness. If there isn’t one, explain how you checked every object.

Always write down which object decides the value. That way someone else can check it without redoing the whole table.

## Try it without a model

Imagine a club with four lockers, g, h, m and n. O(x) means x is occupied. L(x) means x has its key handed out.

| Locker | O(x) | L(x) |
|---|---|---|
| g | T | T |
| h | F | F |
| m | F | T |
| n | F | F |

On paper, decide the value of each claim and note which locker decides it.

1. ∀x (O(x) → L(x))
2. ∃x (O(x) → ¬L(x))
3. ∃x (O(x) ∧ ¬L(x))

Then imagine locker g is freed, so O(g) becomes F. Decide 1 and 3 again. Save your answers before the check.

## To take away

- A predicate with a name is a proposition. With a quantifier, it talks about the whole domain.
- A counterexample refutes a universal and a witness proves an existential. For the other way around, you have to check every object.
- Negating swaps ∀ for ∃, or the other way around, and moves the negation inside.
- “None comply” isn’t the negation of “all comply.”

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §24.5](https://forallx.openlogicproject.org/html/Ch24.html) and [Chapter 31](https://forallx.openlogicproject.org/html/Ch31.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Evaluation in a finite domain was turned into a search by hand with a fictional case.
