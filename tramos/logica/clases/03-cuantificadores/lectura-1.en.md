---
original: b50d55a3b6b6
---
# What does “every” claim?

Imagine a lab with five laptops, which we call a, b, c, d and e. That set is the **domain**, what we’re going to check. A **predicate** is a phrase with a gap, like “… has an encrypted disk.” We write it C(x). If you put a name in the gap you get a proposition: C(a) says that laptop a has an encrypted disk, and it’s T or F as in the previous classes.

- C(x): x has an encrypted disk.
- K(x): x asks for a password at startup.
- D(x): x has an up-to-date system.

| Laptop | C(x) | K(x) | D(x) |
|---|---|---|---|
| a | T | T | T |
| b | T | T | F |
| c | F | T | T |
| d | F | F | T |
| e | T | F | F |

## A worked case

The lab report says, “Every encrypted laptop asks for a password.”

1. Say it without “every”: for any laptop, if it’s encrypted, it asks for a password.
2. The **universal quantifier** ∀x is read “for all x.” The claim becomes ∀x (C(x) → K(x)). The x is a **variable**: it marks the place each laptop takes, one at a time.
3. Each laptop is a case, like a row in class 02. Put its name in place of x and work out the arrow.

| Laptop | C(x) | K(x) | C(x) → K(x) |
|---|---|---|---|
| a | T | T | T |
| b | T | T | T |
| c | F | T | T |
| d | F | F | T |
| e | T | F | F |

4. The claim requires T in all five rows. Laptop e gives F, so the claim is false. One is enough: it’s a **counterexample**.

In a finite domain, the universal works like a conjunction with one part per object. Here, ∀x (C(x) → K(x)) says the same as the five arrows joined with ∧, from C(a) → K(a) to C(e) → K(e).

Why an arrow and not a conjunction? ∀x (C(x) ∧ K(x)) would say that every laptop is encrypted and asks for a password. Laptop c already disproves it, even though the report wasn’t about it. The arrow leaves out the ones that aren’t encrypted: c and d don’t trigger the requirement, just like a false antecedent in class 02.

The **existential quantifier** ∃x is read “there is at least one x.” “Some unencrypted laptop asks for a password” is written ∃x (¬C(x) ∧ K(x)). To show that it’s true, a **witness** is enough: laptop c.

Go back to the red chair in the video. In which row of a table like this one would you put it against “all ravens are black”? Answer from memory in the check.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 23](https://forallx.openlogicproject.org/html/Ch23.html) and [§24.1](https://forallx.openlogicproject.org/html/Ch24.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). An imaginary domain and a table by object were added.
