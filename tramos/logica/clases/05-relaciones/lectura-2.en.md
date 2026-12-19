---
original: 34927df8acd6
---
# Does every arrow have its way back and its shortcut?

Imagine a test network. Four servers, web, vpn, wiki and db, forward alerts to each other. The relation H, “forwards alerts to,” has these pairs.

$$
H = \{(\text{web}, \text{vpn}),\ (\text{vpn}, \text{web}),\ (\text{vpn}, \text{db}),\ (\text{web}, \text{db}),\ (\text{wiki}, \text{db})\}
$$

In a table, each row is the first element of the pair and each column, the second. A ✓ marks the pairs of H.

| H | web | vpn | wiki | db |
|---|---|---|---|---|
| **web** | | ✓ | | ✓ |
| **vpn** | ✓ | | | ✓ |
| **wiki** | | | | ✓ |
| **db** | | | | |

In the table, a reflexive relation has a ✓ all along the diagonal. A symmetric one looks the same if you mirror it across the diagonal.

## Symmetry: the relation turned around

The **inverse** of Q turns each pair around. Zach writes it “R⁻¹ = {⟨y, x⟩ : ⟨x, y⟩ ∈ R}”; with this class’s notation, Q⁻¹ = {(y, x) : (x, y) ∈ Q}. Q is symmetric exactly when every pair of Q is also in Q⁻¹, that is, when Q ⊆ Q⁻¹. It’s an inclusion, as in class 04, and a single pair of Q \ Q⁻¹ refutes it.

For H, the inverse is H⁻¹ = {(vpn, web), (web, vpn), (db, vpn), (db, web), (db, wiki)}. So H \ H⁻¹ = {(vpn, db), (web, db), (wiki, db)}. It isn’t empty, so H isn’t symmetric: for example, vpn forwards to db and db doesn’t forward to vpn.

## Transitivity: the two-step pairs

Collect the pairs you get from two arrows in a row. SLC calls them the **relative product**.

$$
Q \circ Q = \{(x, z) : \exists y\ (x\,Q\,y \land y\,Q\,z)\}
$$

Q is transitive exactly when every two-step pair is already in Q: Q ∘ Q ⊆ Q. A single pair of (Q ∘ Q) \ Q refutes it.

There are two cases worth looking at carefully.

- **The path can come back to the start.** In the definition, x and z can be the same element. If x Q y and y Q x, transitivity requires x Q x: a loop.
- **No paths, no counterexample.** If there are no two arrows in a row, Q ∘ Q = ∅ and the relation is transitive, like a universal with an empty antecedent. For example, the empty relation is symmetric and transitive, but on a set with elements it isn’t reflexive.

Watch out for “not symmetric.” One pair without its way back is enough. It doesn’t mean that no arrow has its way back: H has the way there and back between web and vpn, and it still isn’t symmetric.

## Complete the case

On your sheet, find the paths of two arrows in H. You already have two: web → vpn → db and vpn → web → db, which give (web, db) and (vpn, db), and both are in H. The arrows that reach db go no further, because db doesn’t forward anything. Find the missing paths, write H ∘ H and (H ∘ H) \ H, and decide whether H is transitive. If it isn’t, which pairs would you have to add?

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 (Definitions 2.4 and 2.5) and §2.7 (Definition 2.38: inverse and relative product), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). SLC writes the relative product with a bar, R | S; this reading uses ∘ and writes Q ∘ Q. That a relation is symmetric if and only if it equals its inverse is also stated by Oscar Levin in [Discrete Mathematics: An Open Introduction, §2.6](https://discrete.openmathbooks.org/dmoi4/sec_gt-relations.html), which is only linked. The characterizations with Q ⊆ Q⁻¹ and Q ∘ Q ⊆ Q, the fictional network and the table are our own.
