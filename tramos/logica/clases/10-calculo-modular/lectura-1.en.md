---
original: 78f6066dc0a6
---
# Replacing a number with its remainder

In the video, congruence behaves like equality when you add and multiply. This block proves it with the definition by the difference and uses it to compute the remainder of a big calculation without doing it in full.

## Adding and multiplying congruent numbers

If a ≡ b (mod n) and c ≡ d (mod n), then:

$$
a + c \equiv b + d, \qquad a - c \equiv b - d, \qquad a \cdot c \equiv b \cdot d \pmod{n}
$$

**The sum, worked out.** That a ≡ b means that a − b = k · n for some integer k, and that c ≡ d means that c − d = j · n for some integer j. Adding the two equalities:

$$
(a + c) - (b + d) = (k + j) \cdot n
$$

The difference is a multiple of n, so a + c ≡ b + d. The difference a − c works the same way, with k − j.

**The product.** You have to look at the difference ac − bd. Adding and subtracting bc:

$$
ac - bd = c\,(a - b) + b\,(c - d) = (ck + bj) \cdot n
$$

It's also a multiple of n. In short: in a calculation with additions, subtractions and products you can replace any number with another congruent one, for example its remainder, and the result stays in the same class.

## A worked example

What remainder does 83 · 59 + 41 leave when divided by 7? Instead of multiplying, replace each number with its remainder: 83 = 7 · 11 + 6, 59 = 7 · 8 + 3 and 41 = 7 · 5 + 6.

$$
83 \cdot 59 + 41 \equiv 6 \cdot 3 + 6 = 24 \equiv 3 \pmod{7}
$$

If an intermediate result grows, it can also be replaced with its remainder: 6 · 3 = 18 ≡ 4, and 4 + 6 = 10 ≡ 3. And the replacement doesn't have to be the remainder: 6 ≡ −1 (mod 7), so the calculation is also (−1) · 3 + (−1) = −4 ≡ 3. To check it in full: 83 · 59 + 41 = 4938 = 7 · 705 + 3.

## Powers

A power is a repeated product, so at each step you multiply the previous remainder and take the remainder again. With the powers of 3 modulo 7:

| k | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| remainder of 3ᵏ | 3 | 2 | 6 | 4 | 5 | 1 | 3 |

For example, 3⁴ ≡ 6 · 3 = 18 ≡ 4. At k = 6 a 1 shows up, and from there the table repeats: multiplying by 3⁶ is like multiplying by 1.

```mermaid
flowchart LR
  accTitle: The powers of 3 modulo 7 go around in a cycle
  accDescr: Each arrow multiplies by 3 and takes the remainder of dividing by 7. From 3 you go to 2, to 6, to 4, to 5 and to 1, and from 1 back to 3. The cycle has six steps.
  A["3¹ ≡ 3"] --> B["3² ≡ 2"] --> C["3³ ≡ 6"] --> D["3⁴ ≡ 4"] --> E["3⁵ ≡ 5"] --> F["3⁶ ≡ 1"] --> A
```

For 3²⁰ it's enough to write 20 = 6 · 3 + 2:

$$
3^{20} = (3^6)^3 \cdot 3^2 \equiv 1^3 \cdot 2 = 2 \pmod{7}
$$

## What can't be replaced: the exponent

The rule is about the numbers being added or multiplied. The exponent isn't one of them: it counts how many times you multiply. Since 20 ≡ 6 (mod 7), you might want to replace 3²⁰ with 3⁶, but 3⁶ ≡ 1, and 3²⁰ ≡ 2. What does shorten the exponent is the cycle in the table, which here has six steps, not seven.

> **Sources.** Adapted from Wikipedia contributors, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291) (in Spanish), section "Proposiciones básicas," Proposition 2 and its proof, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: the sum and the product are written with the difference and in a different order; the examples, the table, the diagram and the warning about the exponent with 3²⁰ are our own. The same warning is in Mathematics for Computer Science, §8.7, and the same rules are in Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Congruence and Arithmetic*, and in the MIT OpenCourseWare video, which are only linked.
