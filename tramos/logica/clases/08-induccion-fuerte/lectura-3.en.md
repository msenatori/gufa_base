---
original: f0fa3ed490eb
---
# Ordinary or strong, and with which cases?

To the five checks from class 07 (statement, base case, direction, hypothesis and first step), add these four when the step uses more than one case or a case that isn't P(k).

1. **Which cases it uses.** Write down each P(j) that appears in the step for an arbitrary k + 1.
2. **Whether they're covered.** Is each one ≥ a and ≤ k for every k + 1 where the step is used?
3. **Whether there are enough base cases.** Is each n from a up to the first k + 1 where the step works checked separately?
4. **Whether strong induction was needed.** If the step only uses P(k), ordinary induction is enough. If it uses another case, the hypothesis has to cover it.

If a check fails, say which one and with which n. If it can be fixed, say what is proved after the fix.

## Try it without a model

Our own cases. Two people handed in these proofs.

**Argument A.** "Let u be the sequence with u(0) = 2, u(1) = 3 and u(n) = 3u(n − 1) − 2u(n − 2) for n ≥ 2. For every n ≥ 0, u(n) = 2ⁿ + 1. Base cases: u(0) = 2 = 2⁰ + 1 and u(1) = 3 = 2¹ + 1. Step: let k ≥ 1 and suppose that u(j) = 2ʲ + 1 for every j with 0 ≤ j ≤ k. Then u(k + 1) = 3u(k) − 2u(k − 1) = 3(2ᵏ + 1) − 2(2ᵏ⁻¹ + 1) = 3 · 2ᵏ − 2ᵏ + 1 = 2ᵏ⁺¹ + 1. By strong induction, it holds for every n ≥ 0."

**Argument B.** "With 3- and 8-credit tokens you can pay any amount n ≥ 14. Base case: 14 = 3 + 3 + 8. Step: let k ≥ 14 and suppose you can pay any amount between 14 and k. By the hypothesis, you can pay k + 1 − 3, and adding a 3-credit token you pay k + 1. By strong induction, it holds for every n ≥ 14."

On paper, run each argument through the checks and decide whether it's a complete proof. If it isn't, say what's missing, whether the claim is true from 14 on and how to fix it.

Then change "n ≥ 14" in argument B to "n ≥ 13," with base case 13, and decide what you need to know whether the new claim holds. Save your answers before the check.

## Takeaways

- In strong induction, the step assumes P(j) for every j from a up to k, not just P(k). It helps when P(k + 1) depends on cases other than the previous one.
- It doesn't prove more than ordinary induction: what's strong is the hypothesis.
- Every case the step uses has to be covered. If the step goes back d places, you need d base cases, and the step starts after them.
- To review a proof, write down which cases the step uses and try it with the first k + 1, with numbers.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §§B.2–B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The checks extend the ones from class 07.
