---
original: a94e55db2bbd
---
# Checking the notes

**B, C and E** are wrong. Fictional cases. Each pair gives the number of 3s and 7s in that order. To check the list, take 7s out of the amount one at a time and keep the remainders divisible by three, zero included. Stop before reaching a negative remainder.

| Total | Distributions |
|---|---|
| 51 | (17, 0), (10, 3), (3, 6) |
| 52 | (15, 1), (8, 4), (1, 7) |
| 54 | (18, 0), (11, 3), (4, 6) |
| 55 | (16, 1), (9, 4), (2, 7) |
| 56 | (14, 2), (7, 5), (0, 8) |
| 58 | (17, 1), (10, 4), (3, 7) |
| 59 | (15, 2), (8, 5), (1, 8) |
| 60 | (20, 0), (13, 3), (6, 6) |

**B and E** confuse three payments with three mixed payments. For 51, (17, 0) has to be removed; for 56, (0, 8). In each case **two** mixed ones are left. In **A and H**, on the other hand, the three payments for 55 and the three for 58 all have both values. A remainder of zero closes a payment, but does not guarantee that it is mixed.

**C** leaves out (1, 8). Removing the 3 leaves eight 7s, which do not meet the initial requirement. If I also allow (0, 8) when starting from 56, I recover the three possibilities for 59. In **F**, (18, 0) and (11, 3) both give 54. One is not mixed and the other is. The note is correct: keeping only the total erases that difference.

**D and G** each ask for two examples. For 52, (1, 7) carries eight pieces and (8, 4) carries twelve. For 60, (6, 6) carries twelve and (13, 3) carries sixteen. All of them use both values. They do not need to be the only possible payments to support those notes.

Adapted from [Manes ©2018, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/) and [Abelson and G. J. Sussman with J. Sussman, Counting change; version by Henz and Wrigstad with J. Sussman](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Our own counts and arguments.
