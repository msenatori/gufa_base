---
original: 8bc666ff6af6
---
**Allowed help:** none on your first attempt at each block, with paper and these instructions. When you close each block, documentation: the indicated sections of Levin’s *Discrete Mathematics* and its published solutions, only after you write down what you expect to find.

# Does each case lead to the next?

Before proving, check the claim with the first values of n. Before opening one of the book’s checks or the worked solution, write down what you expect it to confirm. Keep your attempts even if you correct them. In each proof, mark the line where you use the hypothesis.

## Induction in the book (35 min)

Open [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), by Oscar Levin. Read the subsection *Formalizing Proofs* and, from *Examples*, Examples 4.5.2 and 4.5.3. The book calls the inductive step the *inductive case* and the hypothesis the *inductive hypothesis*.

1. In Example 4.5.2, mark P(n), the base case, the hypothesis and the line where it’s used. It’s the sum from the video. Compare it with the proof about n bits in reading 1: what does it do the same and what changes?
2. In Example 4.5.3, how does the book find 6ᵏ − 1 inside 6ᵏ⁺¹ − 1? Write it with the four steps from reading 2 and compare it with argument A in reading 3.
3. In Reading Question 1 (*Reading Questions*), decide on paper which options work as the first line of the proof and why you rule out the others. Then mark them in the book and read the feedback on each one.
4. Solve Practice Problems 1 to 5 (*Practice Problems*) on paper and then check them with the book’s feedback. In Problem 5 you have to put lines in order and leave out the ones that don’t belong: before checking, write down why you rule out each one.

**To pick up again**, save your marks on the two examples. When you come back, explain without looking why in Problem 1 it isn’t enough for P(k) to imply P(k + 1) for at least one k.

## Sum identities (50 min)

Before each proof, check the identity with n = 1, 2, 3 and 4 and write down which term is added on the left when you go from k to k + 1.

1. Prove Additional Exercise 4 (*Additional Exercises*) of [Levin, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html): 1 + 3 + 5 + ⋯ + (2n − 1) = n² for every n ≥ 1. Then compare your proof with the book’s, in Appendix B (*Selected Solutions*).
2. Prove Additional Exercise 10: 1² + 2² + ⋯ + n² = n(n + 1)(2n + 1)/6 for every n ≥ 1. The book doesn’t publish its solution: check each line of your step with k = 3 and then compare with this class’s worked solution.
3. Our own case, with no formula. Work out 1/(1·2) + 1/(2·3) + ⋯ + 1/(n(n + 1)) for n = 1, 2, 3 and 4. Write a formula you think holds for every n ≥ 1 and prove it by induction. Can the sum reach 1 for some n?

**To pick up again**, save the three proofs. When you come back, redo without looking the step for the sum of squares up to the line where you use the hypothesis.

## Proofs that fail (35 min)

Continue with the Additional Exercises of [Levin, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html).

1. Exercises 12, 14 and 16 give proofs that don’t work. For each one, before opening the book’s solution, run it through the five checks from reading 3. Write which check fails and the evidence: a specific n or k with the numbers in plain sight. Then compare with the solution in the book’s Appendix B.
2. Prove Exercise 17 by induction: n² + n is even for every n ∈ ℕ. The book gives a hint (Appendix A, *Selected Hints*), not the solution. Write down what you expect this class’s worked solution to say and only then compare.
3. Go back to Exercise 16. For which n is the claim that n² + n is odd true? Use what you proved in item 2.

**To pick up again**, save the three diagnoses. When you come back, explain without looking how Exercises 12 and 16 are alike and how 14 is different.

## A verdict on a bit field (45 min)

Imagine a test protocol that uses control fields of n bits. So that the receiver doesn’t lose sync, it forbids two 1 bits in a row: with 3 bits, 101 is allowed and 110 isn’t. A colleague prepared this report to decide how many bits the field needs.

- (i) “With n bits there are 2ⁿ strings in all. With 1 bit there are 2: 0 and 1. Each string of k bits gives exactly two of k + 1 bits, one ending in 0 and another ending in 1. And each string of k + 1 bits comes from a single string of k bits, the one left when you remove its last bit. So the number doubles at each step.”
- (ii) “Of those, the ones without two 1s in a row are 2ⁿ⁻¹ + 1. We checked it: with 1 bit there are 2 (0 and 1), with 2 bits there are 3 (00, 01 and 10) and with 3 bits there are 5.”
- (iii) “And we proved it by induction. Base case: with 1 bit, 2⁰ + 1 = 2. Step: each valid string of k bits can be extended with a 0. With a 1 too, except the one ending in 1, which is only one. So with k + 1 bits there are 2(2ᵏ⁻¹ + 1) − 1 = 2ᵏ + 1 valid strings.”
- (iv) “Therefore, an 8-bit field allows 129 valid values, which is enough for the 100 control messages we need.”

Write a verdict. For each claim, decide whether the conclusion is true and whether the reason it gives supports it, with specific strings in plain sight. If a proof fails, say which check from reading 3 fails and for which k. Say how many valid values an 8-bit field really has and how many bits are needed, at least, for 100 messages. Explain how you got those numbers so that someone else can check them. Close with what your count doesn’t prove.

**To pick up again**, save the verdict and the predictions from all four blocks. Copy your results into the practice submission. After comparing with the worked solution, mark the first difference and redo that reasoning. If everything matches, count the valid 5-bit strings that end in 1 and explain why there are as many of them as valid 3-bit strings.

> **Sources for all four blocks.** The first three point to Oscar Levin, [Discrete Mathematics: An Open Introduction, 4th ed., §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): it’s only linked, and its examples, exercises and solutions aren’t copied. The five checks are the ones from reading 3, adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The sum of fractions in the second block and the fourth block are our own fictional cases.
