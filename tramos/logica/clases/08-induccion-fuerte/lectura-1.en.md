---
original: a9f24ef8b416
---
# When the previous case isn't enough

In the game from the MIT video, a stack of 10 blocks can be split, for example, into one of 3 and one of 7. Then the game goes on in those two stacks. To know how many points they give, you need the claim for 3 and for 7, not for 9. The induction of class 07 only assumes P(k), the previous case. This reading shows the form of induction that lets you assume all the previous cases.

## A case where P(k) doesn't help

Our own case. A prime number is an integer greater than 1 whose only positive divisors are 1 and itself. The claim is that every integer n ≥ 2 is prime or is a product of primes.

Think about 60. The number before it, 59, is prime, and knowing that says nothing about 60. What helps is that 60 = 6 · 10. Since 6 = 2 · 3 and 10 = 2 · 5, you get 60 = 2 · 3 · 2 · 5. The cases you need are 6 and 10, far from 59. For 91 = 7 · 13 they would be 7 and 13. You don't know in advance which ones you'll need, so you assume all of them.

```mermaid
flowchart TD
  accTitle: Which cases 60 uses
  accDescr: 60 uses 6 and 10, because 60 is 6 times 10. 6 uses 2 and 3, and 10 uses 2 and 5. 59 doesn't appear.
  A["60 = 6 · 10"] --> B["6 = 2 · 3"]
  A --> C["10 = 2 · 5"]
  B --> D["2, prime"]
  B --> E["3, prime"]
  C --> F["2, prime"]
  C --> G["5, prime"]
```

## The principle

To prove that P(n) holds for every n ≥ a with **strong induction**, you need two things:

$$
\underbrace{P(a)}_{\text{base case}}
\qquad \text{and} \qquad
\underbrace{\forall k \ge a\ \Big( \big(P(a) \wedge P(a+1) \wedge \cdots \wedge P(k)\big) \to P(k+1) \Big)}_{\text{inductive step}}
$$

- The base case is the same as in class 07.
- In the step, the hypothesis is no longer just P(k): it's P(j) for every j with a ≤ j ≤ k. It's called the **strong inductive hypothesis**. By contrast, the induction of class 07 is called ordinary or weak induction.

Why is it enough? The base case gives P(a). The step with k = a says: if P(a) holds, P(a + 1) holds. Now P(a) and P(a + 1) hold, and the step with k = a + 1 gives P(a + 2), and so on. By the time you reach k + 1, you've already gone through all the earlier ones. The strong hypothesis only lets you use them.

The name doesn't mean it proves more things: what's strong is the hypothesis. The two forms are equivalent. A proof by strong induction can be rewritten as one by ordinary induction, and vice versa.

## A worked case: primes

**The statement.** P(n) is "n is prime or is a product of primes."

**Base case.** P(2): 2 is prime.

**Inductive step.** Let k ≥ 2 be arbitrary. The strong hypothesis is P(j) for every j with 2 ≤ j ≤ k. You have to reach P(k + 1). There are two cases.

- If k + 1 is prime, P(k + 1) holds.
- If not, k + 1 = d · e, with d and e between 2 and k. Neither one reaches k + 1: if d ≥ 2, then e ≤ (k + 1)/2 ≤ k, and the same goes for d. **By the hypothesis**, applied to d and to e, not to k, each one is prime or a product of primes. Putting the two products together, k + 1 is a product of primes.

**Conclusion.** By strong induction, P(n) holds for every n ≥ 2. With 60, the step uses P(6) and P(10), as in the diagram.

> **Sources.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.3 (the variant that assumes the claim for all smaller numbers and why it's also enough), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The equivalence of the two forms and the names "strong" and "weak" come from Wikipedia contributors, [Mathematical induction](https://en.wikipedia.org/wiki/Mathematical_induction), section "Complete (strong) induction," [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: principle written with connectives, and the case of 60 and the diagram, which are our own. The same proof about primes is in Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), Example 4.6.4, which is only linked.
