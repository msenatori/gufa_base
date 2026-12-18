---
original: 8e3ab3755fb7
---
# The order and the parentheses

Take the imaginary menu from the book. Use $S$ for “the meal includes soup” and $E$ for “the meal includes salad.” Each letter stands for a complete statement. Keep the same key throughout.

“The meal includes soup **or** salad” can mean different things. In logic, $S \lor E$ is an **inclusive disjunction**. It requires at least one item and allows both. To order exactly one, add the condition that the two can’t come together.

$$
(S \lor E) \land \neg(S \land E)
$$

Follow both branches of the diagram. One rules out an empty plate. The other rules out getting both items.

```mermaid
flowchart TD
  accTitle: Two conditions for accepting exactly one item
  accDescr: S and E feed into both an OR gate and an AND gate. A NOT gate inverts the AND output. A final AND gate combines that result with the OR output.
  S[Soup] --> O[Inclusive OR]
  E[Salad] --> O
  S --> Y[AND]
  E --> Y
  Y --> N[NOT]
  O --> R[Final AND]
  N --> R
```

The **scope** of a negation is the part whose value it flips. In $\neg S \land E$ it flips only $S$. In $\neg(S \land E)$ you first determine whether both items come together and then flip that result.

## Fill in the reasoning

Suppose you get just salad. Write this on paper and fill in the blanks. “$S$ is F and $E$ is T. The OR branch gives T. The branch through NOT gives ___ because ___. The final result is ___.” Save your sentence for the quiz.

Look up *negation*, *conjunction* and *disjunction* in Chapter 5 of Part II of the book. Draw each symbol from memory and then check it against the text.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 5](https://forallx.openlogicproject.org/html/Ch5.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The menu example from §§5.2–5.3 was adapted and a diagram added.
