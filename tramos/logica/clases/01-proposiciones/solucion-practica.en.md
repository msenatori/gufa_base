---
original: 05e2f31f173e
---
# Worked solution

## The imaginary menu

The rows follow the order TT, TF, FT, FF. Each numbered column represents one order.

| S | E | 1. At least one | 2. Exactly one | 3. Neither | 4. Not both |
|---|---|---|---|---|---|
| T | T | T | F | F | F |
| T | F | T | T | F | T |
| F | T | T | T | F | T |
| F | F | F | F | T | T |

1. $S \lor E$ accepts both items together or either one alone.
2. $(S \lor E) \land \neg(S \land E)$ accepts only meals with a single item.
3. $\neg(S \lor E)$ accepts only an empty plate.
4. $\neg(S \land E)$ rules out only the meal with both items.

You need TT to distinguish 1 from 2 and FF to distinguish 2 from 4. On those two rows, 3 and 4 still agree. Add TF or FT. Three meals suffice, and each serves an essential purpose. This separates the four orders under consideration. A different rule could disagree precisely on the meal you left out.

## A.6 and C.2

| A | B | $A \lor B$ | $\neg(A \lor B)$ | $\neg A$ | $\neg B$ | $\neg A \land \neg B$ |
|---|---|---|---|---|---|---|
| T | T | T | F | F | F | F |
| T | F | T | F | F | T | F |
| F | T | T | F | T | F | F |
| F | F | F | T | T | T | T |

In A.6, denying that the meal includes at least one item is equivalent to requiring that both be absent. Both formulas express order 3.

| X | Y | $X \land Y$ | $X \lor Y$ | Expression in brackets | Final negation |
|---|---|---|---|---|---|
| T | T | T | T | T | F |
| T | F | F | T | T | F |
| F | T | F | T | T | F |
| F | F | F | F | F | T |

C.2 also expresses order 3. Whenever both items arrive, at least one has arrived. Removing the first branch leaves the column for the expression in brackets unchanged. In FT, for example, the conjunction is false but the disjunction gives T, so the final result is F.

## B.3

The first circuit feeds A and B into an OR gate, then sends that output and C to an AND gate. The second feeds B and C into an AND gate, then sends that output and A to an OR gate.

| ABC | $A \lor B$ | First circuit | $B \land C$ | Second circuit |
|---|---|---|---|---|
| TTT | T | T | T | T |
| TTF | T | F | F | T |
| TFT | T | T | F | T |
| TFF | T | F | F | T |
| FTT | T | T | T | T |
| FTF | T | F | F | F |
| FFT | F | F | F | F |
| FFF | F | F | F | F |

In TTF and TFF, C turns the first output off and A turns the second on. B can take either value. When C is true, both formulas reduce to $A \lor B$. That’s why testing only those cases would hide the change.

## B.1 and A.9

Read each sequence of outputs from left to right, using the order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF for ABC.

| Operation | Outputs |
|---|---|
| $A \land B$ | T T F F F F F F |
| $(A \land B) \land C$ | T F F F F F F F |
| $B \land C$ | T F F F T F F F |
| $A \land (B \land C)$ | T F F F F F F F |
| $C \lor A$ | T T T T T F T F |
| $(C \lor A) \lor B$ | T T T T T T T F |
| $\neg[(C \lor A) \lor B]$ | F F F F F F F T |
| $\neg C \land \neg A$ | F F F F F T F T |
| $(\neg C \land \neg A) \land \neg B$ | F F F F F F F T |

In B.1 I’d recommend the replacement. Both formulas require all three inputs to be true. This conclusion applies to these two rules. It doesn’t generalize to combinations of AND and OR like the ones in B.3.

In A.9, FFF is the only row that makes the disjunction false and its negation true. In FTF, B is true. Leaving B unnegated would make the second formula accept that row even though the original rejects it.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selected exercises were solved using intermediate columns and the orders from [Chapter 5](https://forallx.openlogicproject.org/html/Ch5.html) were compared.
