---
original: b3e7ee9ab2d8
---
# Which photo would you show to complain?

Imagine a laundry with a sign that promises, “If you pay for express service, your clothes are ready at six.” You kept your receipt for express service, and at six you took a photo of your clothes still in the washing machine.

1. Let $E$ stand for “I paid for express service” and $R$ for “my clothes are ready at six.” Both sentences are about the same order.
2. Write $E \to R$. The part that triggers the requirement is the **antecedent**, here $E$. The part that is required is the **consequent**, here $R$.
3. The receipt sets $E$ to T. The photo sets $R$ to F. Giving a value to each letter is a **valuation**.
4. That row makes the conditional false. A single order like that is a **counterexample** to the claim that the laundry always keeps its promise.

What if you lost the receipt? The photo on its own is also consistent with a regular order, and for those the sign promises no time. Not knowing whether you paid doesn’t entitle you to write F for $E$ either. You have two possible rows with $R$ false and different verdicts.

| E | R | $E \to R$ | What happened |
|---|---|---|---|
| T | T | T | The promise was kept. |
| T | F | F | The promise was broken. |
| F | T | T | The regular order was ready. |
| F | F | T | The regular order was still in progress. |

We use the **material conditional**. When the antecedent is false, the conditional is T because that row falls outside the requirement. This often surprises people. A late regular order is compatible with the promise, even though on its own it says very little about express service.

Go back to your AND drawing. Working out the output of the circuit from two inputs is one thing. Evaluating a claim about the circuit, such as “if the output is on, the first input is on,” is another. To test that claim, you’d have to look for an output that is on while the first input is off. Reconstruct the drawing from memory in the quiz.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) and [Chapter 9](https://forallx.openlogicproject.org/html/Ch9.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The table was applied to a fictional promise.
