---
original: 0dc63e9c909e
---
# Same remainder, difference a multiple

In the video, congruence is defined with the difference, and then it's said to be the same as having the same remainder. This block builds that equivalence: one direction worked out and the other for you to complete.

## Two definitions that agree

Two integers a and b are **congruent modulo n** if they leave the same remainder when divided by n. It's written like this:

$$
a \equiv b \pmod{n}
$$

For example, 23 ≡ −9 (mod 4): 23 = 4 · 5 + 3 and −9 = 4 · (−3) + 3. The 12-hour clock is a familiar case: 15 ≡ 3 (mod 12), and that's why 15:00 reads as 3 o'clock.

The other definition, the one in the video, says that a ≡ b (mod n) if n divides a − b, that is, if a − b = k · n for some integer k. With 23 and −9: 23 − (−9) = 32 = 4 · 8.

**One direction, worked out.** If a and b leave the same remainder r, then a = q₁ · n + r and b = q₂ · n + r. When you subtract, r cancels out:

$$
a - b = (q_1 - q_2) \cdot n
$$

The difference is a multiple of n. With 23 and −9: 5 − (−3) = 8, and 32 = 8 · 4.

**The other direction, for you to complete.** Now suppose that a − b = k · n. Write the division with remainder of b, b = q · n + r, with 0 ≤ r < n. Then:

$$
a = b + k \cdot n = (q + k) \cdot n + r
$$

Your turn. On your sheet, explain why that last equation says that the remainder of a is also r. Which part of division with remainder do you use? Try it with a = 29, b = −3 and n = 8: write the division with remainder of each one and the difference.

## An equivalence relation

In class 05, a relation that is reflexive, symmetric and transitive was called an equivalence relation. Congruence modulo n is one, and with the remainder definition you see it right away, because "having the same remainder" behaves like equality:

- a has the same remainder as a;
- if a has the same remainder as b, then b has the same remainder as a;
- if a has the same remainder as b, and b the same as c, then a has the same as c.

Each element has its **equivalence class**: the set of the elements related to it. In *Sets, Logic, Computation*, Proposition 2.12 says that two elements are related if and only if they have the same class. In congruence modulo n, the class of a number is its remainder class: [23] and [−9] are the same class, the class of 3 modulo 4.

Save your answers before the check.

> **Sources.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.3, Definitions 2.10 and 2.11, Proposition 2.12 and Example 2.13, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and from Wikipedia contributors, [Modular arithmetic](https://en.wikipedia.org/w/index.php?title=Modular_arithmetic&oldid=1382702311), section "Motivating example" (the 12-hour clock) and section "Congruence" (the two forms of the definition), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: the examples and the proof of the two directions are our own. The same equivalence is in Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), *Congruence and Divisibility*, and in the MIT OpenCourseWare video, which are only linked.
