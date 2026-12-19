---
original: cfdd39d4ef8b
---
# Who beats whom?

In the video, Kevin plays with four Efron dice, whose faces have these numbers.

- A: 4, 4, 4, 4, 0, 0
- B: 3, 3, 3, 3, 3, 3
- C: 6, 6, 2, 2, 2, 2
- D: 5, 5, 5, 1, 1, 1

When you roll two dice there are 6 × 6 = 36 equally likely outcomes. We say that x **beats** y if die x rolls a higher number in more than half of those outcomes, that is, in more than 18. Counting face by face gives this table. Each cell says in how many of the 36 outcomes the row’s die wins.

| Row against column | A | B | C | D |
|---|---|---|---|---|
| A | — | 24 | 16 | 12 |
| B | 12 | — | 24 | 18 |
| C | 20 | 12 | — | 24 |
| D | 24 | 18 | 12 | — |

## A relation is a set of pairs

In “A beats B” the order matters: it isn’t the same as “B beats A.” That’s why we use **ordered pairs**. (x, y) and (y, x) are different pairs if x ≠ y. On the other hand, {x, y} = {y, x}, because order doesn’t count in a set.

The **Cartesian product** A × B is, in Zach’s words, the set “{⟨x, y⟩ : x ∈ A and y ∈ B},” all the pairs whose first element is in A and whose second is in B. If A has n elements and B has m, A × B has n · m.

For Zach, “a binary relation on a set A is a subset of A²,” the product of that set with itself. It’s the list of the pairs that meet a condition. For the dice, there are 4 · 4 = 16 possible pairs. The relation “beats,” which we call W (for “wins against”), keeps the ones above 18 in the table.

$$
W = \{(A, B),\ (B, C),\ (C, D),\ (D, A),\ (C, A)\}
$$

Instead of (x, y) ∈ W you can also write x W y. B and D tie at 18, so neither (B, D) nor (D, B) is in W.

A relation on a finite set is drawn as a directed graph: one point per element and an arrow from x to y for each pair (x, y).

```mermaid
flowchart LR
  accTitle: The relation beats among Efron's dice
  accDescr: Four dice, A, B, C and D. There are arrows from A to B, from B to C, from C to D, from D to A and from C to A. There is no arrow between B and D.
  A --> B
  B --> C
  C --> D
  D --> A
  C --> A
```

## Three properties, three universals

Let Q be a relation on a set. Each property is a universal with an arrow, like the ones in class 03.

$$
\begin{aligned}
\text{reflexive:}\quad & \forall x\ (x\,Q\,x) \\
\text{symmetric:}\quad & \forall x\,\forall y\ (x\,Q\,y \to y\,Q\,x) \\
\text{transitive:}\quad & \forall x\,\forall y\,\forall z\ (x\,Q\,y \land y\,Q\,z \to x\,Q\,z)
\end{aligned}
$$

Zach says it like this: a relation R is reflexive “iff, for every x ∈ A, Rxx,” transitive “iff, whenever Rxy and Ryz, then also Rxz,” and symmetric “iff, whenever Rxy, then also Ryx.”

In the graph, a **reflexive** relation has a loop at every point. A **symmetric** one has the arrow back for every arrow. A **transitive** one has a direct shortcut for every path of two arrows.

## A worked case

Check W against each property and look for a counterexample. One is enough to refute a universal.

- **Reflexive?** It would need (A, A): A against a die equal to A. Two equal dice have the same chances, so neither wins in more than half of the outcomes. No die beats itself: W isn’t reflexive.
- **Symmetric?** (A, B) ∈ W and (B, A) ∉ W. One pair is enough: W isn’t symmetric.
- **Transitive?** Go through each path of two arrows and see whether the shortcut is there.

| Path x → y → z | (x, z) ∈ W? |
|---|---|
| A → B → C | no |
| B → C → D | no |
| B → C → A | no |
| C → D → A | yes |
| C → A → B | no |
| D → A → B | no |

The first path is already a counterexample: A beats B, B beats C, and A doesn’t beat C. W isn’t transitive. That’s what Kevin takes advantage of. Although A heads the chain A, B, C, D, against A he picks D, which beats it in 24 of the 36 outcomes.

A path with a shortcut proves nothing: C → D → A has one. To claim that a relation is transitive you have to check every path of two arrows.

> **Source.** The faces of the dice follow Wikipedia contributors, [Intransitive dice](https://en.wikipedia.org/w/index.php?title=Intransitive_dice&oldid=1391517849), section “Efron’s dice,” [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The definitions are adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §1.5 (Definitions 1.23 and 1.24, Proposition 1.27), §2.1 (Definition 2.1), §2.2 (Definitions 2.3 to 2.5) and §2.5 (Definition 2.28), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and quote its wording. Changes: pairs with parentheses instead of ⟨x, y⟩, table of outcomes worked out from the faces, our own walk through the paths and diagram.
