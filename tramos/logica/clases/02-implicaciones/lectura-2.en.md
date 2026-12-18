---
original: aa902bea3f8a
---
# Who needs what?

Imagine a repair shop with two signs. You want to know whether they give the same instruction.

- “If you bring your claim ticket, we hand over the part.”
- “We hand over the part only if you bring your claim ticket.”

Use $C$ for “you bring your claim ticket” and $P$ for “we hand over the part.” On the first sign, bringing the ticket is enough to demand the part. You write $C \to P$. On the second, the ticket is a requirement for handing over the part. If the part is handed over, there must be a ticket. You write $P \to C$.

Swapping the two parts gives you the **converse**. To find your way when the word order changes, read “A only if B” as “A requires B.” By contrast, “A if B” says that B is enough for A.

Try following one row through this diagram. The arrows in the drawing show which question to read next.

```mermaid
flowchart TD
  accTitle: How to evaluate a promise
  accDescr: With a false antecedent the promise is T. With a true antecedent you have to look at the consequent.
  A{Does the antecedent hold?} -->|Yes| B{Does the consequent hold?}
  A -->|No| C[T because it falls outside]
  B -->|Yes| D[T because it was kept]
  B -->|No| E[F because it was broken]
```

In the order $C,P$, the row TF makes the first rule false. You have your ticket and leave without the part. For the converse, you start by looking at the handover. Since there was none, the second rule gives T.

From memory, fill in the missing reason on your sheet: “In FT the rules also differ, because the first requires … and the second requires ….” Try reading each sign aloud as if you were the person picking up the part.

There’s another way to change the first rule. **Negating** it amounts to describing exactly how it is broken. For $\neg(C \to P)$ you need $C \land \neg P$. If you swap the letters instead, you get a rule that can even hold alongside the original. In TT both hold.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) and [Chapter 9](https://forallx.openlogicproject.org/html/Ch9.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The fictional signs and the diagram were built from the table.
