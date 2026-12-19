---
original: fbf8666113c2
---
# Go back to your first prediction

## The two forms in the book

The book checks Reading Question 1 and Practice Problems 1 and 2 on the spot. Here is only what this class adds.

1. The statement P(n), the base case and the conclusion stay the same. The hypothesis changes: in §4.5 you assume P(k), and in §4.6, P(j) for every j ≤ k. The structure in §4.6 adds, in parentheses, that other base cases may need to be proved. In a footnote, the book explains that the base case could be left out, but it still writes it separately.
2. The step uses P(k) and P(k − 1). With "Let k ≥ 2," the first k + 1 it proves is 3, and the base cases are 0 and 1: P(2) is left unproved. It can be fixed in two ways. One is to start the step at k ≥ 1: with k = 1 it uses P(1) and P(0), which are the base cases. The other is to check a₂ directly: a₂ = 5 · 2 − 6 · 1 = 4 = 2².
3. The 2 × 3 bar broken into 2 and 4 uses P(2) and P(4). If a single square is broken off a 1 × (k + 1) bar, the step uses P(1) and P(k). The proposition has base case P(2) and doesn't prove P(1) anywhere, even though the hypothesis includes it. P(1) is true: a one-square bar is already separated, with 0 = 1 − 1 breaks. Practice Problem 2 makes it the base case, and that way nothing is left uncovered.
4. The book checks them.

## Base cases and amounts

1. **Exercise 1.** From 1 to 14 you can get 3, 6, 7, 9, 10, 12, 13 and 14. You can't get 1, 2, 4, 5, 8 and 11. P(n) is "you can get exactly n points with 3 and with 7." The base cases are 12 = 3 + 3 + 3 + 3, 13 = 3 + 3 + 7 and 14 = 7 + 7. Step: let k ≥ 14 and suppose P(j) for every j with 12 ≤ j ≤ k. Since k + 1 ≥ 15, the total k + 1 − 3 is between 12 and k, so it can be obtained, and with 3 more points you reach k + 1. There are three base cases because the step goes back 3, as the hint says. The book doesn't publish the solution to this exercise: there was nothing to compare against, and each case was checked by hand.
2. **Exercise 3.** 13 = 8 + 4 + 1 and 22 = 16 + 4 + 2. For 22, the step subtracts the largest power of 2 less than 22, which is 16, and uses the case 6 = 4 + 2. Since 6 < 16, the way of writing 6 doesn't repeat the 16. The solution in the book's Appendix B does exactly this and agrees with this reasoning. It writes it in the form of *Sets, Logic, Computation*: it assumes P(k) for every k < n and proves P(n). It's the same strong induction, with other names: this class's "k + 1" is its n.
3. **Exercise 8.** Six squares: a 3 × 3 grid in which a 2 × 2 block is left uncut, 1 + 5 = 6. Seven: four squares, one of them cut into four, 3 + 4 = 7. Eight: a 4 × 4 grid in which a 3 × 3 block is left uncut, 1 + 7 = 8. Cutting one of the squares into four always adds 3, so the step uses P(n − 3). For n = 9, that's 6, the first covered case. That's why you need three base cases, 6, 7 and 8. The book gives a hint and not the solution: there was nothing to compare against.

## What each proof is missing

1. **The sum of three previous terms.** The step uses s(k), s(k − 1) and s(k − 2), and the rule holds from n = 4 on. You need three base cases, s(1), s(2) and s(3), and the step from k ≥ 3. Missing are s(2) = 1 ≤ 4 and s(3) = 1 ≤ 8, which are true. The computation in the step is fine: 2ᵏ + 2ᵏ⁻¹ + 2ᵏ⁻² = 7 · 2ᵏ⁻² < 8 · 2ᵏ⁻² = 2ᵏ⁺¹. Once completed, it proves s(n) ≤ 2ⁿ for every n ≥ 1.
2. **The strong induction that wasn't needed.** The step only uses 3ᵏ − 1, which is P(k). The proof is correct, and with the ordinary hypothesis it would be too. Assuming more doesn't make it wrong: only one case is used.
3. **The tournament.** The step uses P(a) and P(b), not P(k). Writing "which is P(k)" is a mistake: a and b can be any pair that adds up to k + 1. The hypothesis has to be strong: P(j) for every j with 1 ≤ j ≤ k. Each side has at least one team, so a and b are between 1 and k, and base case P(1) is enough. With the hypothesis corrected, it proves the claim for every n ≥ 1. 1 and 3 differ in this: 1 is missing base cases, because it always goes back 3 places, and 3 has the base cases it needs but misstates which cases it uses.

## A verdict on the bit field

- **(i)** The conclusion and the reason are correct. It's the rule from the worked solution of class 07: splitting the strings by how they end neither repeats nor leaves out any. It gives 2, 3, 5, 8, 13, 21, 34, 55, 89 and 144 for n = 1 to 10.
- **(ii)** The conclusion is true, but the proof is missing a base case. The step uses c(k) and c(k − 1), and the rule holds from n = 3 on, so c(2) has to be checked. The enough-base-cases check fails, at n = 2. It's fixed with c(2) = 3 ≥ 2.25 and the step from k + 1 ≥ 3. The inequality in the step is fine, because 1 + 1.5 = 2.5 ≥ 1.5² = 2.25.
- **(iii)** It's false: c(4) = 8 and 1.7⁴ = 8.3521. Both base cases are fine, and so is c(3) = 5 ≥ 4.913. The step fails: the computation needs 1 + 1.7 ≥ 1.7², and 2.7 < 2.89. A proof with all the base cases it needs can still fail in the step.
- **(iv)** The first sentence is true: c(12) ≥ 1.5¹² ≈ 129.7, and in fact c(12) = 377. The second is false. The bound gives a sufficient condition, not the exact count. With the rule in (i), c(9) = 89 isn't enough and c(10) = 144 is: you need 10 bits.

**How to check it.** Compute c(n) with the rule in (i) from c(1) = 2 and c(2) = 3, and check the first values by listing the strings, for example the 8 of 4 bits. Compute the powers separately: 1.5¹¹ ≈ 86.5 and 1.5¹² ≈ 129.7.

**What the computations don't prove.** The bound in (ii) works for every n, but it only gives a minimum: to decide how many bits you need, you use the exact value. That the step in (iii) fails isn't enough to say the claim is false: what refutes it is the counterexample, n = 4. And none of this says whether the receiver really needs the no-two-1s-in-a-row rule: that's a fact about the fictional protocol.

**If everything matched.** The step works if b² ≤ b + 1, and the base cases do if b ≤ 2 and b² ≤ 3. The largest b, which satisfies b² = b + 1, is (1 + √5)/2 ≈ 1.618, and it meets the base cases: 1.618 ≤ 2 and 2.618 ≤ 3.

> **Source of the worked solution.** Our own worked solution. The solution to Exercise 3 of Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), is published in the book's Appendix B and was compared against, without copying it. Those of Exercises 1 and 8 aren't published, only their hints: there was nothing to compare against, and each base case was checked by hand. The values of c(n) and of the powers were checked with a program, and those of c(n), also, by listing the strings up to 10 bits. The answers to the reading question and the practice problems stay in the book and aren't copied.
