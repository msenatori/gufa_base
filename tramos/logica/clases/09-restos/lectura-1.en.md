---
original: 0a6ac626f8ca
---
# One number, n remainders

In the review, each base case of the 4-credit tokens started a chain of numbers with the same remainder when divided by 4. This reading looks at those remainders: how many there are, how to compute them with negative numbers too, and how they group all the integers.

## Division with remainder

Dividing 23 by 4 gives 5 with 3 left over: 23 = 4 · 5 + 3. What's left over has to be less than 4, because if 4 or more were left over, 4 would fit in once more. In general, to divide an integer a by an integer n ≥ 1:

$$
a = q \cdot n + r \qquad \text{with} \qquad 0 \le r < n
$$

For each a and each n there is only one quotient q and only one remainder r that satisfy both conditions. This is **division with remainder**, or [Euclidean division](https://en.wikipedia.org/w/index.php?title=Euclidean_division&oldid=1388275510). Levin calls it the *division algorithm*. The quotient is the largest integer q with q · n ≤ a, and the remainder is what's missing to reach a.

## With negative numbers

The condition 0 ≤ r < n also holds if a is negative. With −7 and n = 4:

- −7 = 4 · (−1) − 3 leaves a "remainder" of −3, which doesn't satisfy 0 ≤ r.
- With one less in the quotient, −7 = 4 · (−2) + 1. Now r = 1, which is between 0 and 3.

The remainder of dividing −7 by 4 is 1, not 3 or −3. Notice that 4 · (−2) = −8 is the largest multiple of 4 that doesn't go past −7. If a calculation gives you a negative remainder, add n to the remainder and subtract 1 from the quotient.

## Remainder classes

With n fixed, each integer has one of n possible remainders: 0, 1, …, n − 1. If you group the integers by their remainder, you get n sets, the **remainder classes** modulo n, also called *residue classes*. Modulo 4 they are these:

| Remainder | Remainder class modulo 4 |
|---|---|
| 0 | {…, −8, −4, 0, 4, 8, 12, 16, …} |
| 1 | {…, −7, −3, 1, 5, 9, 13, 17, …} |
| 2 | {…, −6, −2, 2, 6, 10, 14, 18, …} |
| 3 | {…, −5, −1, 3, 7, 11, 15, 19, …} |

The table shows two things:

- **Each class moves in steps of 4.** Adding or subtracting 4 doesn't change a number's remainder: −7, −3, 1, 5 and 9 all leave remainder 1.
- **Each integer is in exactly one row**, because its remainder is unique. The classes don't overlap and together they cover the integers: they form a **partition** of the integers.

The chains of the 4-credit tokens are pieces of these rows. The step that adds a 4-credit token never changes rows, and that's why each row needs a base case:

```mermaid
flowchart LR
  accTitle: Four chains, one per remainder
  accDescr: From each base case, adding 4 leads to the next number in the same class. 12 leads to 16 and 20, with remainder 0. 13 leads to 17 and 21, with remainder 1. 14 leads to 18 and 22, with remainder 2. 15 leads to 19 and 23, with remainder 3. No arrow changes the remainder.
  A["12 · remainder 0"] --> B["16"] --> C["20"]
  D["13 · remainder 1"] --> E["17"] --> F["21"]
  G["14 · remainder 2"] --> H["18"] --> I["22"]
  J["15 · remainder 3"] --> K["19"] --> L["23"]
```

> **Sources.** Adapted from Wikipedia contributors, [Euclidean division](https://en.wikipedia.org/w/index.php?title=Euclidean_division&oldid=1388275510), section "Division theorem" (the condition 0 ≤ r < |b| and that with it the quotient and the remainder are unique), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), and from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.3, Example 2.13 (the n classes modulo n), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: the examples, the table, the diagram and the rule for negative remainders are our own. The classes modulo 5 with negative numbers are in Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Remainder Classes*, Example 6.2.2, which is only linked.
