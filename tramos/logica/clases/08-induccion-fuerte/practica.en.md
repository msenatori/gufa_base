---
original: 9b0961a81722
---
**Allowed help:** none on your first attempt at each block, with paper and these instructions. When you close each block, documentation: the indicated sections of Levin's *Discrete Mathematics* and its published solutions, only after you write down what you expect to find.

# Which cases does the step need?

In each proof, before writing the step, write down which previous cases it uses and from which k + 1 on they are all covered. Before opening one of the book's checks or the worked solution, write down what you expect it to confirm. Keep your attempts even if you correct them.

## The two forms in the book (35 min)

Open [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), by Oscar Levin. Read Example 4.6.2, in *Section Preview*, and the subsection *Divide and Conquer*, with the structure of a proof by strong induction (*Strong Induction Proof Structure*), Proposition 4.6.3 and Example 4.6.4.

1. Put the structure in §4.6 side by side with the one in *Formalizing Proofs* in [§4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html). What changes and what stays the same?
2. In Example 4.6.2, which cases does the step use? The step starts with "Let k ≥ 2." As written, for which values of k + 1 does it prove P(k + 1)? Is any n left unproved? If so, how do you fix it?
3. In Proposition 4.6.3, a 6-square bar (2 × 3) is broken into one of 2 and one of 4. Which cases does the step use? Now think of a 1 × (k + 1) bar from which a single square is broken off. Which case does it use, and does the proposition prove it? Compare with Practice Problem 2.
4. Decide Reading Question 1 (*Reading Questions*) on paper and then mark it in the book to read its feedback. Solve Practice Problems 1 and 2 (*Practice Problems*) on paper and then check them with the book's checker. In Problem 2 some lines are left over: before checking, write down why you discard each one.

**To pick up again**, keep your marks on the examples. When you come back, explain without looking which n Example 4.6.2 was missing.

## Base cases and amounts (45 min)

Continue with the *Additional Exercises* of [Levin, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html).

1. **Exercise 1.** A team only scores 3 and 7 points at a time. Before proving, make a table from 1 to 14 and mark which totals can be obtained. Then prove by strong induction that any total from 12 on can be obtained. How many base cases do you use and why? The book gives a hint (Appendix A, *Selected Hints*), not the solution: write down what you expect this class's worked solution to say and only then compare.
2. **Exercise 3.** Every positive integer is a power of 2 or a sum of distinct powers of 2. Before proving, write 13 and 22 that way. Which smaller number does the step use for 22? Prove it and compare with the solution in the book's Appendix B (*Selected Solutions*). Notice how the book writes the hypothesis: is it the same form as in this class?
3. **Exercise 8.** A square can be cut into n smaller squares for every n ≥ 6. Draw cuts that give 6, 7 and 8 squares. Which cut always adds 3? Which previous case does the step use, and why do you need three base cases? The book gives a hint, not the solution.

**To pick up again**, keep the tables and the drawings. When you come back, say without looking how many base cases each exercise needs and why.

## What each proof is missing (35 min)

Our own cases. These three proofs are incomplete. For each one, mark which previous cases the step uses, whether the base cases cover them and whether strong induction was needed. Then complete it or say which claim is proved.

1. **A sum of three previous terms.** Let s(1) = s(2) = s(3) = 1 and s(n) = s(n − 1) + s(n − 2) + s(n − 3) for n ≥ 4. "For every n ≥ 1, s(n) ≤ 2ⁿ. Base case: s(1) = 1 ≤ 2. Step: suppose s(j) ≤ 2ʲ for every j with 1 ≤ j ≤ k. Then s(k + 1) = s(k) + s(k − 1) + s(k − 2) ≤ 2ᵏ + 2ᵏ⁻¹ + 2ᵏ⁻² < 2ᵏ⁺¹."
2. **A strong induction that wasn't needed.** "For every n ≥ 1, 3ⁿ − 1 is even. Base case: 3 − 1 = 2. Step: suppose 3ʲ − 1 is even for every j with 1 ≤ j ≤ k. Then 3ᵏ⁺¹ − 1 = 3(3ᵏ − 1) + 2, which is even."
3. **A tournament.** "In a single-elimination tournament, with no ties, with n ≥ 1 teams, n − 1 games are played, however the bracket is set up. Base case: with one team no game is played. Step: in a tournament of k + 1 teams, the final pits the winners of two sides against each other, with a and b teams, a + b = k + 1. By the hypothesis, which is P(k), each side plays a − 1 and b − 1 games. With the final, that's a + b − 1 = k."

**To pick up again**, keep the three diagnoses. When you come back, explain without looking how 1 and 3 differ.

## A verdict on the bit field (50 min)

A fictional case. It's the protocol from class 07: n-bit control fields with no two 1s in a row. With c(n) for the number of valid n-bit values, the classmate corrected their count and prepared this report.

- (i) "c(1) = 2, c(2) = 3 and c(n) = c(n − 1) + c(n − 2) for n ≥ 3: a valid string ends in 0, with any valid string of n − 1 bits in front, or in 01, with any valid string of n − 2 bits in front."
- (ii) "By strong induction, c(n) ≥ 1.5ⁿ for every n ≥ 1. Base case: c(1) = 2 ≥ 1.5. Step: if it holds for every j ≤ k, then c(k + 1) = c(k) + c(k − 1) ≥ 1.5ᵏ + 1.5ᵏ⁻¹ = 2.5 · 1.5ᵏ⁻¹ ≥ 2.25 · 1.5ᵏ⁻¹ = 1.5ᵏ⁺¹."
- (iii) "The same proof gives a better bound: c(n) ≥ 1.7ⁿ, and this time we checked two base cases, c(1) = 2 ≥ 1.7 and c(2) = 3 ≥ 2.89."
- (iv) "Since 1.5¹² ≈ 129.7, with 12 bits there are at least 129 valid values and they're enough for the 100 messages. The bound says nothing about 11 bits or fewer, so there's no way to know whether a smaller field would be enough."

Write a verdict. For each claim, decide whether the conclusion is true and whether the reason it gives supports it, with the numbers in view. If a proof fails, say which check from reading 3 fails and for which n. Say the minimum number of bits needed for 100 messages and how to check it. Close with what your computations don't prove.

**To pick up again**, keep the verdict and the predictions from the four blocks. Copy your results into the practice submission. After comparing with the worked solution, mark the first difference and redo that reasoning. If everything matches, find the largest number b such that c(n) ≥ bⁿ can be proved with this same step and explain what b has to satisfy.

> **Sources for the four blocks.** The first two refer to Oscar Levin, [Discrete Mathematics: An Open Introduction, 4th ed., §§4.5–4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): it is only linked, and its examples, exercises and solutions are not copied. The checks are those of reading 3, adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §§B.2–B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The third and fourth blocks are our own cases, and the fourth is fictional.
