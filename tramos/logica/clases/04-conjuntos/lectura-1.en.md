---
original: 74be13e0b636
---
# What’s on each list?

A fictional test network. An office has eight devices: web, vpn, wiki, dev, db, backup, print and nas. A **set** is “a collection of objects, considered as a single object.” The objects making up the set are its **elements**, or members. We write them between braces, separated by commas. x ∈ A says that x is an element of A, and x ∉ A, that it isn’t.

A set is defined by its elements and nothing else. Order and repetitions don’t count: {web, vpn} and {vpn, web, vpn} are the same set. The set with no elements is the **empty set**, ∅. We call the set of all the objects under review the **universe**, U. It plays the role of the domain in class 03.

$$
U = \{\text{web}, \text{vpn}, \text{wiki}, \text{dev}, \text{db}, \text{backup}, \text{print}, \text{nas}\}
$$

There are two lists.

- E: the devices that respond from the internet, according to the scanner. E = {web, vpn, wiki, dev}.
- S: the devices that store sensitive data, according to the inventory. S = {vpn, wiki, db, backup}.

## A worked case

Each operation builds a new set with a condition on each element. The condition uses the connectives from class 01.

$$
\begin{aligned}
E \cap S &= \{x : x \in E \land x \in S\} \\
E \cup S &= \{x : x \in E \lor x \in S\} \\
E \setminus S &= \{x : x \in E \land x \notin S\}
\end{aligned}
$$

The **intersection** E ∩ S collects the elements that are in both. The **union** E ∪ S, the ones that are in at least one. The **difference** E \ S, the ones in E that aren’t in S. To work them out, go through the universe one device at a time, like the rows of a table.

| Device | x ∈ E | x ∈ S | E ∩ S | E ∪ S | E \ S |
|---|---|---|---|---|---|
| web | T | F | F | T | T |
| vpn | T | T | T | T | F |
| wiki | T | T | T | T | F |
| dev | T | F | F | T | T |
| db | F | T | F | T | F |
| backup | F | T | F | T | F |
| print | F | F | F | F | F |
| nas | F | F | F | F | F |

Each new column is read from top to bottom and gives a set: the devices with T.

- E ∩ S = {vpn, wiki}. It’s the priority list: exposed and with sensitive data.
- E ∪ S = {web, vpn, wiki, dev, db, backup}. It has six elements, not eight, because vpn and wiki are on both lists and count only once.
- E \ S = {web, dev}. On the other hand, S \ E = {db, backup}: the difference depends on the order.

To count a union without listing it, |A| is the number of elements of A and |A ∪ B| = |A| + |B| − |A ∩ B|: you subtract what was counted twice. Here, |E ∪ S| = 4 + 4 − 2 = 6.

The two extremes: if A and B have no elements in common, |A ∪ B| = |A| + |B|. If every element of B is in A, |A ∪ B| = |A|.

The devices that aren’t on either list form U \ (E ∪ S) = {print, nas}. The difference from the universe is called the **complement**.

The Venn diagram shows the same thing with regions. Each device sits in exactly one place in the rectangle.

![Venn diagram: a rectangle U with two overlapping circles, E on the left and S on the right. Only in E are web and dev. In the shared part, vpn and wiki. Only in S, db and backup. Outside both circles, print and nas.](img/red-e-s.svg)

Go back to the video. What did Sal Khan do with the 3 when he built the union? Answer from memory in the check.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Chapter 1, §1.1 and §1.4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The definitions of universe and complement, in our own words, follow Wikipedia contributors, [Algebra of sets](https://en.wikipedia.org/w/index.php?title=Algebra_of_sets&oldid=1391502820), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Fictional network, membership table by element and our own diagram.
