---
original: 72f856220489
---
# Back to your first prediction

## Induction in the book

The book checks Reading Question 1 and Practice Problems 1 to 5 on the spot. Here is only what this class adds.

1. In Example 4.5.2, P(n) is the equation without “for every,” the base case is P(1) and the hypothesis is the sum up to k. It’s used on the first line of the step, when k + 1 is added to both sides of the hypothesis. It’s the same structure as the one for n bits. What changes is the term that’s added, k + 1 instead of 2ᵏ, and the algebra: you have to find a common denominator and factor out k + 1. Before the formal proof, the book explains why induction is convenient: if you already know the sum up to 100, for the sum up to 101 it’s enough to add 101.
2. The book writes the hypothesis as 6ᵏ − 1 = 5j, solves for 6ᵏ = 5j + 1 and multiplies by 6: 6ᵏ⁺¹ = 30j + 6, so 6ᵏ⁺¹ − 1 = 30j + 5 = 5(6j + 1). It’s the same as argument A with 6 and 5 instead of 4 and 3. The part of P(k) that shows up inside P(k + 1) is 6ᵏ, which is a factor of 6ᵏ⁺¹.
3. The book checks it, with feedback for each option.
4. The book checks them. In Problem 1, “for at least one k” isn’t enough because the chain breaks at any k where the conditional isn’t proved: you need it for every k ≥ 0.

## Sum identities

1. **Exercise 4.** For n = 1, 2, 3 and 4 it gives 1, 4, 9 and 16. In the step, 2(k + 1) − 1 = 2k + 1 is added, and the hypothesis gives 1 + 3 + ⋯ + (2k − 1) + (2k + 1) = k² + 2k + 1 = (k + 1)². The book publishes the solution in its Appendix B and it matches this one.
2. **Exercise 10.** For n = 1, 2, 3 and 4 it gives 1, 5, 14 and 30. P(n) is “1² + ⋯ + n² = n(n + 1)(2n + 1)/6” and the base case is 1 = 1 · 2 · 3/6. In the step, (k + 1)² is added:

   $$
   \begin{aligned}
   1^2 + \cdots + k^2 + (k+1)^2 &= \frac{k(k+1)(2k+1)}{6} + (k+1)^2 && \text{by the hypothesis} \\
   &= \frac{(k+1)\,\big(k(2k+1) + 6(k+1)\big)}{6} \\
   &= \frac{(k+1)(2k^2 + 7k + 6)}{6} = \frac{(k+1)(k+2)(2k+3)}{6},
   \end{aligned}
   $$

   which is P(k + 1), because 2(k + 1) + 1 = 2k + 3. With k = 3, the step says 14 + 16 = 30 = 4 · 5 · 9/6. The book doesn’t publish the solution to this exercise: there was nothing to compare it with.
3. **The sum of fractions.** It gives 1/2, 2/3, 3/4 and 4/5, so the formula is n/(n + 1). Base case: 1/(1 · 2) = 1/2. In the step, 1/((k + 1)(k + 2)) is added:

   $$
   \frac{k}{k+1} + \frac{1}{(k+1)(k+2)} = \frac{k(k+2) + 1}{(k+1)(k+2)} = \frac{(k+1)^2}{(k+1)(k+2)} = \frac{k+1}{k+2}.
   $$

   The sum never reaches 1: n/(n + 1) < 1 for every n, although it gets as close as you like.

## Proofs that fail

1. **Exercise 12.** The base case fails: there isn’t one. P(0) says 0 + 3 = 0 + 7, which is false. The step is fine: if k + 3 = k + 7, adding 1 gives (k + 1) + 3 = (k + 1) + 7. It’s the case from the class’s decision: a valid step doesn’t make any P(n) true.

   **Exercise 14.** The base case is there, 0 < 100. The step fails: it doesn’t hold for every k. It reasons with an example, k = 80, instead of an arbitrary k, and with k = 99 it’s false that 100 < 100 follows from 99 < 100.

   **Exercise 16.** The base case fails: there isn’t one, and P(0) says that 0 is odd, which is false. The algebra in the step is fine. The solutions in the book’s Appendix B match these three diagnoses.
2. **Exercise 17.** P(n) is “n² + n is even.” Base case: P(0), 0 is even. Step: suppose that k² + k is even for an arbitrary k ∈ ℕ. Then (k + 1)² + (k + 1) = k² + 2k + 1 + k + 1 = (k² + k) + 2(k + 1). By the hypothesis, k² + k is even, and 2(k + 1) is even, so the sum is even. The book gives a hint and not the solution: there was nothing to compare it with.
3. **For no n.** By item 2, n² + n is even for every n ∈ ℕ, so it’s never odd. The step in Exercise 16 went from one false claim to another false claim, and that’s why it was still valid.

## A verdict on a bit field

- **(i)** The conclusion and the reason are correct. It’s a proof by induction with base case n = 1. The step says that adding the last bit is a correspondence between the strings of k + 1 bits and the pairs (string of k bits, last bit), and that it doesn’t repeat or leave out any of them, like a bijection from class 06. That’s why the number doubles.
- **(ii)** The three cases are correct, but they don’t prove anything for every n, and the formula is false. With 4 bits it gives 2³ + 1 = 9, and the valid strings are 8: 0000, 0001, 0010, 0100, 0101, 1000, 1001 and 1010.
- **(iii)** The base case and the algebra are fine. The step fails, at the direction check: it doesn’t go from P(k) to P(k + 1) for every k, because it uses a claim that doesn’t hold for an arbitrary k, “the one ending in 1, which is only one.” It holds for k = 1 (1) and k = 2 (01), and that’s why the formula gets it right up to n = 3. With k = 3 there are two valid strings ending in 1, 001 and 101, and the step gives 9 instead of 8. It’s the same kind of failure as Levin’s Exercise 14.
- **(iv)** It’s false, because it comes from (ii). An 8-bit field allows 55 valid values and isn’t enough for 100 messages.

**The correct count.** A valid string of k + 1 bits ends in 0 or in 1. If it ends in 0, what comes before is any valid string of k bits. If it ends in 1, the bit before has to be 0, and what comes before that 0 is any valid string of k − 1 bits. With c(n) for the number of valid strings of n bits:

$$
c(k+1) = c(k) + c(k-1), \qquad c(1) = 2,\ c(2) = 3.
$$

It gives 2, 3, 5, 8, 13, 21, 34, 55, 89 and 144 for n = 1 to 10. With 9 bits there are 89 values, which aren’t enough. You need 10 bits, with 144. To check it, list the strings of 4 bits (8) and of 5 bits (13) and count them by their last bit. With 5 bits, the ones ending in 1 are 5, as many as the valid strings of 3 bits, because they end in “01.”

**What the count doesn’t prove.** Listing up to 5 bits confirms the first values. The rule above is an argument for an arbitrary k, but to use it in a proof by induction the step needs two earlier cases, c(k) and c(k − 1), not just one. With this class’s induction it can’t be written that way. Nor does it say anything about whether the receiver really needs that rule not to lose sync: that’s a fact about the fictional protocol, not about the count.

> **Source of the worked solution.** Our own worked solution. The solutions to Exercises 4, 12, 14 and 16 of Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), are published in the book’s Appendix B and were compared, without copying them. Those to Exercises 10 and 17 aren’t published: there was nothing to compare them with, and each step was checked with small values of k. The numbers of strings were checked by listing every string of 1 to 10 bits. The answers to Reading Question 1 and the Practice Problems stay in the book and aren’t copied.
