---
original: c09224d5b23d
---
# The table read by columns

To decide whether a relation is a function, you go through the rows. The columns tell another story: how many inputs arrive at each output.

## The preimage: a column of the table

The **preimage** of an element y of the codomain is the set of elements of the domain that go to y:

$$
f^{-1}(y) = \{x \in A : f(x) = y\}
$$

It’s the column of y in the table. It’s always a set, which can be empty or have several elements. It exists for any function, even if f has no inverse: it’s a notation for “the ones that arrive at y.”

In the toy hash of reading 1, h⁻¹(6) = {123, 132}, h⁻¹(9) = {405} and h⁻¹(0) = ∅.

## Injective, surjective, bijective

Let f: A → B be a function. Zach’s definitions, read in the table:

- f is **injective** if “for each y ∈ B there is at most one x ∈ A such that f(x) = y.” Each preimage has zero or one element; in the table, each column has at most one ✓.
- f is **surjective** if “for every y ∈ B there is at least one x ∈ A such that f(x) = y,” that is, if ran(f) = B. No preimage is empty; each column has at least one ✓.
- f is **bijective** if “it is both surjective and injective”: each column has exactly one ✓.

Written as universals:

$$
\begin{aligned}
\text{injective:}\quad & \forall x\, \forall x'\ \big(f(x) = f(x') \to x = x'\big) \\
\text{surjective:}\quad & \forall y \in B\ \ \exists x \in A\ \ f(x) = y
\end{aligned}
$$

Injectivity is refuted by a **collision**: two different elements with the same image, like the files in the video. Surjectivity, by an element of B with an empty preimage.

With h: P → C, this happens.

- It isn’t injective: 123 ≠ 132 and h(123) = h(132) = 6.
- It isn’t surjective: h⁻¹(0) = ∅.

If you change the codomain to ran(h) = {6, 7, 9}, the same rule gives a surjective function, which is still not injective. Injectivity depends only on the pairs. Surjectivity also depends on the codomain you chose.

## The inverse of a function

The inverse relation f⁻¹ turns each pair around, as in class 05: it’s the table with rows and columns swapped. For f⁻¹ to be a function from B to A, each row of the new table needs exactly one ✓. Those rows are the columns of the table of f.

- Existence for f⁻¹ asks every column of f to have at least one ✓: that f be surjective.
- Uniqueness for f⁻¹ asks every column of f to have at most one ✓: that f be injective.

So the inverse of f is a function exactly when f is bijective. Zach puts it this way: “for g to be defined, f must be both injective and surjective.” In that case, f⁻¹(f(x)) = x for every x in A.

## More inputs than outputs

If A has more elements than B, no function from A to B is injective. Each row needs its ✓. If each column had at most one, there would be at most as many ✓ as columns, which are fewer than the rows. It’s the pigeon argument from the video: the files are the pigeons and the codes, the pigeonholes.

## Complete the case

Go back to the office of reading 1. The function that assigns to each server the person who manages it is g = M⁻¹ = {(web, Ale), (vpn, Bruno), (db, Bruno)}, from S = {web, vpn, db} to A = {Ale, Bruno, Ceci}.

On your sheet, build the table of g with one row per server and one column per person. You already have one preimage: g⁻¹(Ale) = {web}. Write the other two and decide whether g is injective and whether it’s surjective. Does it have an inverse? Then look for the smallest change in who manages each server that gives g an inverse.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.2 (Definitions 3.8, 3.9 and 3.11) and §3.4 (Definition 3.15 and the paragraph after it, where Zach explains that to invert f it has to be injective and surjective), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), quoting its wording. Changes: reading by rows and columns, our own cases and counting argument. The notation f⁻¹(y) for the preimage, which Levin calls the *complete inverse image*, and the warning that it isn’t an inverse function are also in Oscar Levin, [Discrete Mathematics: An Open Introduction, §5.2](https://discrete.openmathbooks.org/dmoi4/sec_structures-functions.html), subsection *Image and Inverse Image*, which is only linked. The pigeon argument is the one in the Computerphile video, which is only linked.
