---
original: 08f980b9cea6
---
# Two ways to read a rule

Two formulas are **equivalent** if they give the same result for every combination of truth values assigned to their letters. A single row with different outputs tells them apart. To establish equivalence with a table, you need every row.

Start with one column per distinct letter. Each new letter doubles the number of cases because it can be T or F in every case you already have. With $n$ letters you get $2^n$ rows. A repeated letter keeps its value throughout a row.

For three letters, put four Ts followed by four Fs in the first column. Alternate in pairs in the second column and one at a time in the third. That way, each pair in the first two columns appears once with T in the third and once with F.

In each row, work out what’s inside the parentheses first. Give each intermediate result its own column. Mark the **main connective**, the operation you perform last to get the value of the entire formula.

## Try it on your own

Do $P \lor (P \land Q)$ and $P$ always give the same result? Work it out on paper. Save your evidence for the quiz.

## What to remember

Before comparing columns, check what each letter stands for, which parts each symbol acts on and whether the rows in both tables follow the same order.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The procedure for building rows was summarized and a comparison added using the criterion from [Chapter 12](https://forallx.openlogicproject.org/html/Ch12.html).
