---
original: 8d764a51db27
---
# What does a wire stand for?

In the video, a signal can be on or off. On paper, write **T** when the statement “the input is on” is true and **F** when it’s false. Pick a particular wire and a particular instant. If you change the signal later, that’s a new case.

A **proposition** is the claim made by a statement that can be true or false. Whether you know which value it has is a separate question.

## A worked example

Imagine this conversation in front of a covered control panel.

- “Is input A on?” asks for information. It would make no sense to call the question false.
- “Turn on input A” gives a command. You can obey it or disobey it.
- “Input A is on” makes a claim. Even if nobody lifts the cover, we already know what to check. Let’s call that proposition $A$.

Read the **negation** $\neg A$ as “it is not the case that A.” If you lift the cover and find the input off, $A$ is F and $\neg A$ is T. That’s how a NOT gate flips the value of its input.

A **conjunction** $A \land B$ requires both statements to be true. Let $B$ stand for “input B is on.” With A on and B off, the output of AND is off. To check this on paper, follow the row T, F.

| $A$ | $B$ | $\neg A$ | $A \land B$ |
|---|---|---|---|
| T | T | F | T |
| T | F | F | F |
| F | T | T | F |
| F | F | T | F |

Each row of this **truth table** gives one possible combination. From the first row to the second, B is the only input that changes. That’s why the value in the $\neg A$ column stays the same while the AND output changes.

Cover the table and reconstruct the last two rows before the quiz.

> Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, Chapter 1](https://forallx.openlogicproject.org/html/Ch1.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The distinction between questions, commands and statements is illustrated with a control panel. The table simplifies [Chapter 9](https://forallx.openlogicproject.org/html/Ch9.html).
