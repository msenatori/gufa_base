---
original: a3ec66f802b0
---
# Follow the payments, not the shape of the drawing

Reference for the fictional cases. For payments, each pair gives how many 3-cent and how many 7-cent stamps you used, in that order. A dash means there is no way to complete the remainder.

## Calibrating

| Remainder | 3 and 7 allowed | Only 3 |
|---|---|---|
| 0 | (0, 0) | (0, 0) |
| 4 | — | — |
| 6 | (2, 0) | (2, 0) |
| 7 | (0, 1) | — |
| 9 | (3, 0) | (3, 0) |

4 lies between 3 and 6 and does not admit a 7. 6 does not admit a 7 either. At 7, the 3s jump from 6 to 9; that is where the answer changes when the 7 is forbidden. At 9, taking away a 7 leaves 2. With a remainder of zero I add nothing: if I had set a 7 aside, I go back with that stamp. With a remainder of 4, not even that earlier stamp makes up the shortfall. In class 4, test another remainder before extending a result.

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, and from H. Abelson and G. J. Sussman with J. Sussman, adapted by M. Henz and T. Wrigstad with J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The amounts were changed and a check in both directions was added.

## Defending the split

For 21, I follow the branch that sets a 7 aside each time. At each point I also examine the other branch, which completes with 3s only:

| 7s set aside | Left | Exit without adding more 7s |
|---|---|---|
| 0 | 21 | Seven 3s |
| 1 | 14 | 12 < 14 < 15 |
| 2 | 7 | 6 < 7 < 9 |
| 3 | 0 | Nothing more |

After the third 7 I close without opening another decision. On the way back I recover (7, 0) and (0, 3). They add up to 21 in different ways. A payment with three 7s cannot take any “no more 7s” exit while it still has one left to set aside. One with no 7s must exit at the start. In class 3, trace which data tell two new routes apart.

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, and from H. Abelson and G. J. Sussman with J. Sussman, adapted by M. Henz and T. Wrigstad with J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The amounts were changed and a check in both directions was added.

## Changing the first decision

Now what is left to cover is time, not money. I write the number of 6-minute blocks first and then the number of 8-minute blocks.

- **Deciding about 8.** As I reserve 8-minute blocks, the pending minutes go through 48, 40, 32, 24, 16, 8 and 0. Only 48, 24 and 0 are multiples of 6. The exits give (8, 0), (4, 3) and (0, 6). The longest route has six decisions.
- **Deciding about 6.** As I reserve 6-minute blocks, 48, 42, 36, 30, 24, 18, 12 and 6 are left. Only 48 and 24 are multiples of 8. At the last point an 8-minute block no longer fits: I add the missing 6-minute block to the seven reserved. I recover (0, 6), (4, 3) and (8, 0). The longest route has seven decisions, not eight: the last block is forced.

Check: 8 × 6 = 4 × 6 + 3 × 8 = 6 × 8 = 48 minutes. If I cover (4, 3), the other list keeps a schedule of four short blocks and three long ones with no partner. Matching totals does not detect what is missing. In class 3, compare routes of different lengths before erasing a piece of data.

> Adapted from Michelle Manes © 2018, [Problem Bank 20](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/) and Abelson and Sussman, [SICP §1.2.2](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Two lengths became radio minutes, the goal was changed and two trees were compared.

## Check for 42

| Number of 7s | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Remainder | 42 | 35 | 28 | 21 | 14 | 7 | 0 |
| Number of 3s | 14 | — | — | 7 | — | — | 0 |

A seventh 7 would go over 42. The four dead ends leave one or two cents when grouping by threes. Doubling the payments for 21 separately gives (14, 0) and (0, 6), but **(7, 3)** is missing: 21 + 21 in two different ways within a single payment. In the tree that decides about the 7, each column says how many times to follow “set aside” before excluding the 7 or using up the remainder. If I replace (7, 3) with another copy of (0, 6), there are still three rows totaling 42. Only comparing the pairs, repetitions included, catches both the missing payment and the duplicate. In class 4, test whether a new construction covers every case it promises.

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, and from H. Abelson and G. J. Sussman with J. Sussman, adapted by M. Henz and T. Wrigstad with J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The amounts were changed and a check in both directions was added.

## Defending the route

Yes, there is a payment with both values: (7, 3). To rebuild it I set aside three 7s, one at a time. 21 is left and I use no more 7s. The other way round, I start from seven 3s and recover a 7 for each reservation: 21 → 28 → 35 → 42. If I forget the last one, I go back with 35.

**That none is missing:** given any payment, at each point either it has no 7s pending or I can take one out and continue with the remainder. In the first case the 3s are fixed; in the second the remainder goes down and I cannot keep setting aside forever. The payment reaches a leaf that works.

**That none repeats:** if two routes returned the same pair, at their first split that payment would have to both have and not have a 7 pending. That is impossible. The other way round, each successful leaf fixes the ending and each reservation fixes exactly what to give back. This holds for this drawing; checking three sums does not prove that any drawing is complete. In class 3, try to tell two new routes apart by the first point where they differ.

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, and from H. Abelson and G. J. Sussman with J. Sussman, adapted by M. Henz and T. Wrigstad with J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The amounts were changed and a check in both directions was added.
