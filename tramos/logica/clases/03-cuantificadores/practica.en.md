---
original: 48a431eacee7
---
**Allowed help:** none on your first attempt at each block, with paper and these instructions. When you close each block, documentation: the indicated passages of *forall x: Calgary* and their solutions, only after you write down what you expect to find.

# What does each claim say about the domain?

Before deciding a value, write down what you expect. Before opening a solution or the automatic check, write down what you expect it to confirm. Keep your attempts, even if you correct them. In each block, write down how you checked each result and which object decides each value.

## Animals at the zoo (35 min)

Symbolization key from the book. The domain is all animals.

- A(x): x is an alligator.
- M(x): x is a monkey.
- R(x): x is a reptile.
- Z(x): x lives at the zoo.
- a: Amos.

Symbolize each sentence. We keep the book’s numbering.

3. Some reptile lives at the zoo.
4. Every alligator is a reptile.
5. Any animal that lives at the zoo is either a monkey or an alligator.
6. There are reptiles that are not alligators.
7. If any animal is a reptile, then Amos is.
8. If any animal is an alligator, then it is a reptile.

Write the negation of 4, 5 and 6 in words and in symbols, with the negation attached to the predicates. Sentences 7 and 8 start the same way. Explain why in one the quantifier stays inside the antecedent of the arrow and in the other it covers the whole arrow.

Compare your formulas with the [solution to exercise C in Chapter 24](https://forallx.openlogicproject.org/html/A24.html).

**For next time**, save the six formulas and the three negations. When you return, rewrite 5 and its negation without looking.

## Three people, six sentences (40 min)

Interpretation from the book. The domain comprises only Lemmy, Courtney and Eddy. G(x) is true of all three. H(x) is true of only Courtney. M(x) is true of only Lemmy and Eddy. This M isn’t the one from the previous block: each block has its own key.

Make a table with one row per person and one column per predicate. Decide the value of each sentence and note which person decides it, or how you checked all three.

6. ∃x H(x)
7. ∀x H(x)
8. ∃x ¬M(x)
9. ∃x (H(x) ∧ G(x))
11. ∀x (H(x) ∨ M(x))
14. ∃x G(x) ∧ ∃x ¬G(x)

Write the negation of 7, 11 and 14 without leaving the negation in front of a quantifier. Check in the table that each one gives the opposite value. Then add a fourth person to the domain who makes 11 false, without changing the data for the other three. What does that person have to satisfy? Which other sentence on the list can change depending on what you choose for them?

Compare your values with the [solution to exercise B in Chapter 31](https://forallx.openlogicproject.org/html/A31.html).

**For next time**, save the table and the three negations. When you return, explain out loud which person decides 11 in the domain of four.

## A small domain that tells them apart (40 min)

For each pair, build an interpretation in which one sentence is true and the other false. Write the domain, which objects each predicate is true of, and the value of each sentence. Start with a single object and add more only if that’s not enough. A predicate can be true of no object at all.

1. ∀x (P(x) → ¬Q(x)) and ∃x (P(x) ∧ ¬Q(x))
2. ∃x (P(x) ∧ Q(x)) and ∃x (P(x) → Q(x))
3. ∀x (P(x) → Q(x)) and ∀x (P(x) ∧ Q(x))

Finally, show with an interpretation that ∃x B(x) doesn’t follow from ∀x (A(x) → B(x)). It has to make the first true and the second false. What do your four interpretations have in common?

Compare the three pairs with the [solution for Chapter 33](https://forallx.openlogicproject.org/html/A33.html), exercises B.5 to B.7. The book names the objects 0, 1… and leaves blank the predicate that is true of nothing. The book doesn’t solve exercise D.1, which the last interpretation comes from: check it by working out both sentences in your domain.

**For next time**, save the four interpretations. When you return, change one detail of the first so that both sentences give the same value.

## A verdict on the account policy (50 min)

Imagine an office with six accounts. A(x) means x is an admin account. B(x), that it has been deactivated. S(x), that it uses two-factor authentication.

| Account | A(x) | B(x) | S(x) |
|---|---|---|---|
| ana | T | F | T |
| bruno | T | T | F |
| ceci | F | F | F |
| dario | F | F | T |
| eli | T | F | T |
| gael | F | T | F |

The policy says, “Every admin account that hasn’t been deactivated uses two-factor authentication.” A colleague proposes four drafts to write it.

- (i) ∀x (A(x) → S(x))
- (ii) ∀x (A(x) ∧ ¬B(x) ∧ S(x))
- (iii) ∃x ((A(x) ∧ ¬B(x)) → S(x))
- (iv) ∀x (¬S(x) → (¬A(x) ∨ B(x)))

Write a verdict for the head of IT. It has to say which drafts express the policy, whether the policy is met in this table, and which claim you’d have to prove to maintain that it isn’t met. The head of IT proposes deactivating every admin account to meet the policy. Include your opinion with evidence. Someone else has to be able to reproduce every value you give from the table.

**For next time**, save the verdict and the predictions from all four blocks. Copy your results into the practice submission. After comparing, mark the first difference and redo that value. If everything matches, change a single cell in the table so that the policy is no longer met, and justify the one you chose.

> **Sources for all four blocks.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 24, exercise C.3–8](https://forallx.openlogicproject.org/html/Ch24.html), [Chapter 31, exercise B](https://forallx.openlogicproject.org/html/Ch31.html) and [Chapter 33, exercises B.5–7 and D.1](https://forallx.openlogicproject.org/html/Ch33.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The sentences were selected, the book’s “an reptile” in sentence 7 was corrected to “a reptile”, and negations, a fourth person and the fictional account case were added.
