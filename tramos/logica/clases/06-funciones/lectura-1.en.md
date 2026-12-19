---
original: 4bbb7c4b9c7a
---
# A single image

In the video, a hash algorithm takes a file and returns a code. What makes it useful is that the same file always gives **a single** code. That condition, “each input gives a single output,” is what sets a function apart from any other relation.

## From relation to function

In class 05, a relation linked elements of the same set. Now the pairs start in one set, A, and arrive in another, B: a **relation from A to B** is a subset of A × B.

Zach defines a **function** f: A → B as “a mapping of each element of A to an element of B.” As a set of pairs, it’s a relation from A to B that satisfies two conditions.

$$
\begin{aligned}
\text{existence:}\quad & \forall x \in A\ \ \exists y \in B\ \ (x, y) \in f \\
\text{uniqueness:}\quad & \forall x\, \forall y\, \forall z\ \big((x, y) \in f \land (x, z) \in f \to y = z\big)
\end{aligned}
$$

These are the two conditions of Proposition 3.13 of SLC: “If Rxy and Rxz then y = z; and for every x ∈ A there is some y ∈ B such that ⟨x, y⟩ ∈ R.”

If (x, y) ∈ f, we write f(x) = y and say that y is the **image** of x (Zach calls it the *value* of f for argument x). A is the **domain** and B, the **codomain**. The **range** is the set of images: ran(f) = {f(x) : x ∈ A}, which is included in B.

Both conditions are universals, so each one is refuted by a single element of A:

- existence, by an element of A that isn’t in any pair;
- uniqueness, by an element of A that is in two pairs with different second elements.

Neither of them asks anything of B. An element of B can be the image of several elements of A, or of none.

## A worked case: a toy hash

Our own case. The simplest algorithm Tom Scott suggests is adding up the digits. Here is a small version. The domain is P = {123, 132, 405, 999}, the codomain is C = {0, 1, …, 9} and h(x) is the last digit of the sum of the digits of x.

| x | sum of the digits | h(x) |
|---|---|---|
| 123 | 6 | 6 |
| 132 | 6 | 6 |
| 405 | 9 | 9 |
| 999 | 27 | 7 |

As a set of pairs, h = {(123, 6), (132, 6), (405, 9), (999, 7)}.

- **Existence.** All four elements of P are in some pair.
- **Uniqueness.** The calculation gives a single result: each element of P appears only once as a first element.

So h: P → C is a function. That 123 and 132 have the same image, 6, doesn’t refute it. Neither does the fact that 0, 1, 2, 3, 4, 5 and 8 are nobody’s image: ran(h) = {6, 7, 9}.

## A case that isn’t a function

Imagine an office. A = {Ale, Bruno, Ceci} are people and S = {web, vpn, db} are servers. The relation “manages” is M = {(Ale, web), (Bruno, vpn), (Bruno, db)}. In the table, each row is a person and each column, a server.

| M | web | vpn | db |
|---|---|---|---|
| **Ale** | ✓ | | |
| **Bruno** | | ✓ | ✓ |
| **Ceci** | | | |

```mermaid
flowchart LR
  accTitle: The relation manages, from people to servers
  accDescr: There is an arrow from Ale to web and two arrows leaving Bruno, one to vpn and another to db. No arrow leaves Ceci.
  Ale --> web
  Bruno --> vpn
  Bruno --> db
  Ceci
```

- **Existence.** It fails at Ceci: Ceci’s row is empty.
- **Uniqueness.** It fails at Bruno: Bruno’s row has two ✓.

Either failure is enough: M isn’t a function from A to S. In a table, a relation is a function if **every row has exactly one ✓**. The columns don’t count.

Now read the same pairs the other way around: M⁻¹ = {(web, Ale), (vpn, Bruno), (db, Bruno)}, from S to A. Each server has a single person who manages it, so M⁻¹ is a function from S to A. A relation and its inverse are checked separately: that one isn’t a function says nothing about the other.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.1 (Definition 3.1: function, domain, codomain and range) and §3.3 (Proposition 3.13: when a relation is a function), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), quoting its wording. Changes: pairs with parentheses instead of ⟨x, y⟩, conditions written as universals, our own cases, tables and diagram. The same definition, “a rule that assigns each input exactly one output,” is in Oscar Levin, [Discrete Mathematics: An Open Introduction, §5.2](https://discrete.openmathbooks.org/dmoi4/sec_structures-functions.html), which is only linked. The idea of adding up the digits comes from the Computerphile video, which is only linked.
