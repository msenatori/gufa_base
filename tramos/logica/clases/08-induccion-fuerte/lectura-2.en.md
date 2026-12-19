---
original: a49a61dc9e1b
---
# How many base cases?

The strong hypothesis lets you use any previous case, but only the ones that are covered: those from a up to k. If the step for k + 1 uses P(k + 1 − 4) and k + 1 = a + 1, that case would be a − 3, which comes before the first one. Nobody proved it. This block shows how to know how many base cases you need, with a case you'll complete.

## How to count them

1. **Write down which cases the step uses** for an arbitrary k + 1: P(k), P(k − 1), P(k + 1 − 4), or one that depends on n, like the factors in reading 1.
2. **Find the first k + 1 for which all those cases are ≥ a.** From there on, the step works.
3. **Each n from a up to that first value, not including it, is a base case**: it's checked directly. If the step goes back 4 places, there are 4 base cases.
4. **Try the step with the first k + 1 where you use it**, with numbers.

If the step goes back a number of places that depends on n, as with primes, you have to check that the case it uses never falls below a. There one base case was enough, because the factors are always ≥ 2.

In *Sets, Logic, Computation*, the step is written "if P(l) for all l < k, then P(k)." With k = 0 there is no l < 0, so the hypothesis is true without saying anything, like a "for every" over an empty set in class 03. That's why that step has to prove P(0) on its own. Levin still writes the base case separately, and so does this class.

## A case to complete: 4- and 5-credit tokens

A fictional case, the one in the warm-up question. A test service only accepts tokens worth 4 and 5 credits. You can't pay 11 credits: 11 isn't a multiple of 4, and neither are 11 − 5 = 6 and 11 − 10 = 1. The claim is that, from 12 on, you can pay any amount.

**The statement.** P(n) is "you can pay exactly n credits with 4- and 5-credit tokens." You want P(n) for every n ≥ 12.

**The step.** To pay k + 1, you pay k + 1 − 4 and add a 4-credit token. The case it uses is P(k + 1 − 4), not P(k). That case is covered when k + 1 − 4 ≥ 12, that is, when k + 1 ≥ 16.

**The base cases.** They go from 12 to 15, four of them, because the step goes back 4. The first two:

- 12 = 4 + 4 + 4
- 13 = 4 + 4 + 5

Your turn. On your sheet, write how to pay 14 and 15. Write the full step for a k + 1 ≥ 16 and say why k + 1 − 4 is between 12 and k. Try it with 16 and with 17: which base case does each one come from?

Also think about what would happen with a single base case, P(12), and the same step. Save your answers before the check.

> **Sources.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.3 (the step with "for all l < k" and why with k = 0 it already includes P(0)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). That extra base cases are sometimes needed is stated by Wikipedia contributors in [Mathematical induction](https://en.wikipedia.org/wiki/Mathematical_induction), section "Complete (strong) induction," [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), and by Oscar Levin in [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), in *Strong Induction Proof Structure*, which is only linked. The four steps for counting them and the tokens case are our own.
