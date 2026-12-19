---
original: a2b8ee5b60a2
---
# Review two proofs

To review a proof by induction, your own or someone else’s, go through these five checks.

1. **The statement.** Is P(n) written for a single n, with no “for every” inside it? From which n does the conclusion claim it holds?
2. **The base case.** Was P(a) checked for the first n of the conclusion?
3. **The direction.** Does the step assume P(k) for an arbitrary k ≥ a and reach P(k + 1)?
4. **The hypothesis.** On which line of the step is it used? Mark it.
5. **The first step.** Does the argument of the step work with k = a? Do it with numbers.

If a check fails, say which one. If it can be fixed, say what’s proved after the fix, for example from which n.

## Try it without a model

Our own cases. Two people handed in these proofs.

**Argument A.** “For every n ≥ 1, 4ⁿ − 1 is a multiple of 3. Base case: 4¹ − 1 = 3. Step: let k ≥ 1 and suppose that 4ᵏ − 1 = 3j for some integer j. Then 4ᵏ⁺¹ − 1 = 4 · 4ᵏ − 1 = 4(3j + 1) − 1 = 12j + 3 = 3(4j + 1), which is a multiple of 3. By induction, it holds for every n ≥ 1.”

**Argument B.** “For every n ≥ 0, 2ⁿ ≥ n + 2. Suppose that 2ᵏ ≥ k + 2 for some k ≥ 0. Then 2ᵏ⁺¹ = 2 · 2ᵏ ≥ 2(k + 2) = 2k + 4 ≥ k + 3, because k ≥ 0. That’s P(k + 1). By induction, it holds for every n ≥ 0.”

On paper, run each argument through the five checks and decide whether it’s a complete proof. If it isn’t, say what’s missing, from which n the claim is true and how to fix it.

Then change “multiple of 3” to “multiple of 5” in argument A and decide what you need to know whether the new claim holds for every n ≥ 1. Save your answers before the check.

## Takeaways

- Checking many cases doesn’t prove a “for every n.” One case that fails refutes it.
- A proof by induction has two parts: the base case, P(a), and the step, P(k) → P(k + 1) for every k ≥ a. Without either of them, it proves nothing.
- In the step you assume P(k) for an arbitrary k, not for all of them, and you go from P(k) to P(k + 1), in that direction.
- The hard part of the step is finding P(k) inside P(k + 1), and the step also has to work for the first k.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The checks turn the structure of reading 1 into a review procedure.
