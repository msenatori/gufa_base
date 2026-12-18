---
original: 6f59a028e286
---
# What changes if you move a parenthesis?

**Allowed materials.** Paper, a pencil and these instructions. Make your first attempt from memory, without notes, a calculator or help. Once you’ve saved each attempt, consult the indicated sections to review your method. Leave the book’s solutions closed. You can spread the sections over several days.

Before checking each result, write down what you expect to find and in which row. Keep your first version. Each time you review it, record what you checked, what you changed and what remains unproven.

## Take the order again (35 min)

On our imaginary menu, use S for “the meal includes soup” and E for “the meal includes salad.” Write a formula for each order.

1. At least one item, possibly both.
2. Exactly one item.
3. Neither item.
4. Anything except both together.

Build a single table with rows TT, TF, FT, FF. Enter T wherever the meal satisfies the order. Read each row as if you were about to serve that meal and explain in words which orders it satisfies. Find the smallest set of meals whose results let you tell all four orders apart. Explain why fewer meals won’t do.

Check the key terms against [§§5.2–5.3 in Part II](https://forallx.openlogicproject.org/html/Ch5.html). The book uses T for true and F for false.

**For next time**, save your four formulas and the meals you chose. When you return, reconstruct the “neither” column from memory.

## Two ways to turn down an order (40 min)

Work through exercises A.6 and C.2 in [Part III, Chapter 11](https://forallx.openlogicproject.org/html/Ch11.html). For A.6, evaluate the two sides of the central symbol separately and compare them. In C.2, square brackets group terms just like parentheses.

- A.6. Compare $\neg(A \lor B)$ with $\neg A \land \neg B$.
- C.2. Evaluate $\neg[(X \land Y) \lor (X \lor Y)]$.

Use TT, TF, FT, FF. Give each operation its own column and circle each final output. Translate each expression into a menu order, using the first letter of each pair for soup and the second for salad. Identify which order each expression represents. Try removing the term $(X \land Y)$ along with the “or” that connects it to the rest. Do any results change? Explain without counting symbols.

**For next time**, save your original columns under A.6 and C.2. When you return, reconstruct row FT for both before looking at your calculations.

## A change in grouping (50 min)

Solve exercise B.3 from the same chapter. Compare these two rules.

$$
(A \lor B) \land C
$$

$$
A \lor (B \land C)
$$

Use the order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF. Draw both circuits on paper and calculate the output at each gate. Mark the rows where swapping one circuit for the other would matter. Describe what those rows have in common in one sentence.

Now cover the outputs and try to detect the change by testing only cases where C is true. Record what you’d conclude under that restriction and which test you’d add. Check your calculations against your drawings by tracing the signals in each row that distinguishes the circuits.

**For next time**, save all eight rows of B.3 and both drawings. When you return, explain from memory how the final operations differ.

## An independent review (45 min)

Exercise B.1 proposes replacing $(A \land B) \land C$ with $A \land (B \land C)$. Write a recommendation about the replacement and include all the evidence someone else would need to reproduce your results.

Then solve A.9, $\neg[(C \lor A) \lor B]$. Write a second formula that gives the same output using only negated letters and conjunctions. Verify the equivalence and propose a test case that would catch a missing negation on B in your second formula.

**For next time**, save your tables and test case. In the practice field, enter your menu key, your original columns for A.6, C.2 and B.3 with their row order, and your recommendation with supporting evidence. Before opening the worked solution, use those columns for the automatic check in the next step. Then return to the solution and find the first operation that accounts for each difference. If everything matched, change one input and check your new prediction.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Exercises A.6, C.2, B.3, B.1 and A.9 were selected and rearranged. A check using the menu from [Chapter 5](https://forallx.openlogicproject.org/html/Ch5.html) was added.
