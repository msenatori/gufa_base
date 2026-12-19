---
original: 87efa2f8d42a
---
# Find P(k) inside P(k + 1)

In a sum, the hypothesis shows up on its own: the first k terms of P(k + 1) are the sum in P(k). In other claims you have to look for it, and that’s the hard part of the step. This block shows how to look for it, with a case you’ll complete.

## How to build the step

1. **Write out P(k) and P(k + 1) in full**, one under the other. The difference between them often already tells you what has to be added.
2. **Look in P(k + 1) for what P(k) says**: a shorter sum, a power with one factor fewer, a group with one element fewer.
3. **Use the hypothesis** to replace that part and keep going until you reach P(k + 1). Mark the line where you used it.
4. **Go in the direction of the conditional**: start from what you know from P(k) and reach P(k + 1). If you start from P(k + 1) and reach P(k), you’ve proved the conditional backward, like the converse in class 02.

## A case to complete: the dice

With an ordinary die, with faces 1 to 6, you can throw any total between 1 and 6. With two dice, any total between 2 and 12. The claim is that, for every n ≥ 1, with n dice you can throw any total between n and 6n.

**The statement.** Zach writes P(n) as “It is possible to throw any number between n and 6n using n dice.”

**Base case.** P(1): a die has the faces 1, 2, 3, 4, 5 and 6.

**Inductive step.** Let k ≥ 1 be arbitrary. The hypothesis is P(k): with k dice you can throw any total between k and 6k. With k + 1 dice, P(k + 1) asks for every total between k + 1 and 6k + 6. Think of the k + 1 dice, in Zach’s words, as “throws of k dice plus of throws of the extra k+1-st die”: that’s how P(k) shows up inside P(k + 1).

- **From k + 1 to 6k + 1.** If the extra die shows 1, the total is that of the k dice plus 1. By the hypothesis, the k dice can add up to any value between k and 6k. So you can throw any total between k + 1 and 6k + 1.
- **From 6k + 2 to 6k + 6.** This part is up to you. On your sheet, write what the k dice have to show and what the extra die has to show to reach each of those totals. Do you use the hypothesis in this part?

Before the check, try it with k = 1, the step from one die to two. The first part gives the totals from 2 to 7. Write how each total from 8 to 12 comes out with the second part.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.2, Theorem B.1 and its proof, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), quoting its wording. Changes: the steps for building the inductive step, the second half of the step is left to complete, and the try with k = 1. Finding P(k) inside P(k + 1) with some algebra is what Oscar Levin points out after Example 4.5.3 in [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), which is only linked: “We had to be a little bit clever (i.e., use some algebra).”
