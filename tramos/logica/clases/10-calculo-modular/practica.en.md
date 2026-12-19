---
original: 8261c8b80c50
---
**Allowed help:** none on your first attempt at each block, with paper and these instructions. When you close each block, documentation: the indicated sections of *Mathematics for Computer Science* and of Levin's *Discrete Mathematics*, in English, with Levin's published solutions. To check calculations, Python or a calculator, only after you write down what you expect to come out.

# Calculations with remainders on paper

Before each calculation, write down which number you're going to replace with which. Before opening one of the book's solutions, the worked solution or a calculator, write down what you expect to see. Keep your attempts even if you correct them.

## The rules in Mathematics for Computer Science (35 min)

Open [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), by Lehman, Leighton and Meyer, the textbook of the course the video comes from.

1. In §8.6, read Lemma 8.6.4 (*Congruence*) and its proof. The book proves the sum in two steps and uses transitivity. What does it do differently from the proof in reading 1? Which one convinces you more, and why?
2. In §8.7, read the *General Principle of Remainder Arithmetic*. Before going on with the example (8.9), write the remainders of 3, 3², 3³, 3⁴ and 3⁵ divided by 36. Does a 1 show up? Why can't any power of 3 leave remainder 1 modulo 36? Then compare with the book and find the warning about exponents that follows the calculation.
3. **Problem 8.27** (*Problems for Section 8.6*), parts (a) and (b). Prove that, if n isn't a multiple of 3, n² ≡ 1 (mod 3), and that, if n is odd, n² ≡ 1 (mod 8). Try the candidates. The book doesn't publish solutions: write down how you checked it.
4. **Problem 8.31** (*Problems for Section 8.7*), part (a). In base 16, each digit is multiplied by a power of 16. For which moduli k > 1 is a number congruent to the sum of its base-16 digits? Use the remainder that 16 leaves, as in reading 2.

**To pick up again**, keep the table of the powers of 3 modulo 36. When you come back, explain without looking why the exponent isn't replaced with its remainder.

## Congruences in Levin (40 min)

Open [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), by Oscar Levin.

1. Read *Properties of Congruence* up to *Congruence and Arithmetic*. Before opening the solution to Example 6.2.4, compute on paper the remainder of the power it asks for. Compare your path with the book's: did you use the same cycle?
2. Read *Congruence and Division* and its example with 18 and 42. What does it have to do with case A in reading 3? Write the rule in your own words and try it with 4z ≡ 2 (mod 6).
3. **Exercises 6 and 8** (*Exercises*). In 6, compute the remainder of the power for the four moduli; in 8, solve the three congruences by trying the candidates. Before opening the solutions in the book's Appendix B (*Selected Solutions*), write down what you expect.
4. **Exercises 11 and 14.** Solve the congruence in 11 and describe all its solutions as classes. In 14, first write the congruence the statement sets up. The book publishes the solution to 14 and not the one to 11: write down how you checked 11.

**To pick up again**, keep the tables of candidates. When you come back, say without looking when both sides of a congruence can be divided without changing the modulus.

## Induction and candidates (40 min)

Our own cases.

1. **Two proofs.** Prove by induction that, for every n ≥ 0, 7ⁿ − 2ⁿ is a multiple of 5. Mark the line where you use the hypothesis. Then prove it in one line with the rule for powers. Which part of the induction ended up inside the rule?
2. **The rule for 11.** Use 10 ≡ −1 (mod 11) to prove that a number is congruent modulo 11 to the alternating sum of its digits, starting from the units digit with a + sign. Decide with that rule whether 918 082 is a multiple of 11 and check it with the division.
3. **Can it be a multiple?** Decide whether n² + n + 1 is a multiple of 5 for some integer n, and whether it's a multiple of 7 for some integer n. Choose the method and explain why it's enough.

**To pick up again**, keep the two proofs from 1. When you come back, explain without looking why in 3 it's enough to try a few numbers.

## A verdict on a check digit (50 min)

A fictional case. A team at a test library adds a check digit to each 6-digit record number, to catch errors when it's copied by hand: the remainder of dividing the sum of the 6 digits by 9. For example, record number 304162 gets check digit 7, because 3 + 0 + 4 + 1 + 6 + 2 = 16 ≡ 7. This is their report.

- (i) "If someone miscopies a single digit of the record number, the check digit stops matching."
- (ii) "If the check digit doesn't match, either the record number or the check digit was miscopied."
- (iii) "If someone swaps two adjacent digits, the check digit still matches, so the method doesn't catch any error."
- (iv) "With weights 1, 3, 1, 3, 1, 3 and the remainder modulo 10, any error in one digit and any swap of two adjacent digits is caught, because 3 isn't a multiple of 10."

Write a verdict. For each claim, decide whether the conclusion is true and whether the reason given supports it, with specific record numbers in view. Propose a check digit that catches every one-digit error and every swap of adjacent digits, and check it with 304162 and with the record numbers you used. Close with what your calculations don't prove.

**To pick up again**, keep the verdict and the predictions from the four blocks. Copy your results into the practice submission. After comparing with the worked solution, mark the first difference and redo that reasoning. If everything matches, decide which swaps of two non-adjacent digits the check digit with weights 1, 3, 1, 3, 1, 3 catches, and explain why.

> **Sources for the four blocks.** The first one refers to Eric Lehman, F. Thomson Leighton and Albert R. Meyer, [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/), revision of May 18, 2015, §§8.6–8.7 and Problems 8.27 and 8.31, [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The second one, to Oscar Levin, [Discrete Mathematics: An Open Introduction, 4th ed., §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Both are only linked: their examples, problems and solutions aren't copied. The proofs, the rule for 11, the polynomial and the verdict are our own cases; the verdict is also fictional.
