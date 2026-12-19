---
original: 72765b3c911e
---
# One domino pushes the next

In the Khan Academy video, S(3) = 6 and S(4) = 10 are worked out by hand, and the goal is to prove that S(n) = n(n + 1)/2 for every positive integer n. However many cases you work out, you never finish: there are infinitely many positive integers. This reading shows how to prove a claim like that without checking the cases one by one.

## Many cases aren’t all the cases

“For every n ≥ 1, P(n)” is a universal, like the ones in class 03. A single n that fails refutes it, and no number of cases that come out right proves it.

The word “induction” is also used for generalizing from what you’ve observed. Zach’s example: “if we observe many green emeralds, and nothing that we would call an emerald that’s not green, we might conclude that all emeralds are green.” **Mathematical induction** is something else: it doesn’t generalize, it proves.

## The principle

To prove that P(n) holds for every n ≥ a, you need two things:

$$
\underbrace{P(a)}_{\text{base case}}
\qquad \text{and} \qquad
\underbrace{\forall k \ge a\ \big(P(k) \to P(k+1)\big)}_{\text{inductive step}}
$$

- The **base case** is P(a): you check it directly for the first n of the claim. Zach calls it the *induction basis*.
- The **inductive step** is a conditional for an arbitrary k ≥ a; Zach calls it the *induction step*. As in class 02, to prove a conditional you assume the antecedent, P(k), and reach the consequent, P(k + 1). In Zach’s words, “this assumption is called the *inductive hypothesis*.”

Why is that enough? The base case gives P(1). The step with k = 1 says “if P(1), then P(2),” and since P(1) is true, so is P(2). The step with k = 2 takes you from P(2) to P(3), and so on. You reach any n by using the step n − 1 times.

```mermaid
flowchart LR
  accTitle: The chain of induction
  accDescr: The base case gives P(1). An arrow labeled step with k equal to 1 goes from P(1) to P(2), another with k equal to 2 goes from P(2) to P(3), another with k equal to 3 goes from P(3) to P(4), and the chain goes on.
  P1["P(1), base case"] -->|"step, k = 1"| P2["P(2)"]
  P2 -->|"k = 2"| P3["P(3)"]
  P3 -->|"k = 3"| P4["P(4)"]
  P4 --> M["…"]
```

Assuming P(k) isn’t assuming what you want to prove. You assume it for a single k, and only to see that P(k + 1) follows from it. What you want to prove is that P(n) holds for every n.

## A worked case: n bits set to 1

Our own case. A binary number of n bits with every bit set to 1 is worth 1 + 2 + 4 + ⋯ + 2ⁿ⁻¹. For example, 111 is worth 1 + 2 + 4 = 7. The claim is that, for every n ≥ 1,

$$
1 + 2 + 4 + \cdots + 2^{n-1} = 2^n - 1.
$$

| n | sum | 2ⁿ − 1 |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 1 + 2 = 3 | 3 |
| 3 | 1 + 2 + 4 = 7 | 7 |
| 4 | 1 + 2 + 4 + 8 = 15 | 15 |

The table is convincing, but it doesn’t prove anything. This is the proof.

**The statement.** P(n) is “1 + 2 + ⋯ + 2ⁿ⁻¹ = 2ⁿ − 1.” It has no “for every n” inside it: it’s a claim about a single n. For example, P(3) says that 1 + 2 + 4 = 7.

**Base case.** P(1): on the left there’s a single term, 2⁰ = 1, and on the right, 2¹ − 1 = 1. It’s true.

**Inductive step.** Let k ≥ 1 be arbitrary. The hypothesis is P(k): 1 + 2 + ⋯ + 2ᵏ⁻¹ = 2ᵏ − 1. You have to reach P(k + 1): 1 + 2 + ⋯ + 2ᵏ⁻¹ + 2ᵏ = 2ᵏ⁺¹ − 1. The left side of P(k + 1) starts with the left side of P(k), so you replace that part with what the hypothesis gives:

$$
\begin{aligned}
1 + 2 + \cdots + 2^{k-1} + 2^k &= (2^k - 1) + 2^k && \text{by the hypothesis} \\
&= 2 \cdot 2^k - 1 \\
&= 2^{k+1} - 1.
\end{aligned}
$$

**Conclusion.** The base case and the step both hold, so, by induction, P(n) holds for every n ≥ 1. For example, a byte with its 8 bits set to 1 is worth 2⁸ − 1 = 255.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.1 (mathematical induction as opposed to generalizing from cases, with the emerald example) and §B.2 (the principle, why the base case and the step are enough, and the name inductive hypothesis), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), quoting its wording. Changes: principle written with quantifiers, diagram and our own bits case. The same structure is in Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), subsection *Formalizing Proofs*, which is only linked. The bits identity, counted from 2⁰ to 2ⁿ, is Additional Exercise 2 of that section.
