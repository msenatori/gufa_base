---
original: 40a06012c78a
---
# Go back to your first prediction

## The rules in Mathematics for Computer Science

1. The book first adds c to both sides, a + c ≡ b + c; then it replaces c with d, b + c ≡ b + d; and it joins the two with transitivity. Reading 1 adds the two differences at once: (a + c) − (b + d) = (k + j) · n. Both are correct. The book's shows that adding the same number to both sides is enough; the reading's makes the multiple of n visible.
2. The remainders modulo 36 are 3, 9, 27, 9 and 27: from 3² on, 9 and 27 repeat, and a 1 never shows up. Every power 3ᵏ with k ≥ 1 is a multiple of 3, and a number that leaves remainder 1 modulo 36 is 36m + 1, which isn't a multiple of 3. That's why the cycle doesn't go through 1 and doesn't start at 3¹. The book's warning says that replacing an exponent with its remainder would be a serious mistake, because the exponent counts multiplications.
3. **Problem 8.27.** (a) If n isn't a multiple of 3, n ≡ 1 or n ≡ 2 (mod 3). By the product rule, n² ≡ 1 or n² ≡ 4 ≡ 1. (b) If n is odd, n ≡ 1, 3, 5 or 7 (mod 8), and n² ≡ 1, 9, 25 or 49, all four of which leave remainder 1: 9 = 8 + 1, 25 = 24 + 1 and 49 = 48 + 1. The candidates are enough because n² depends only on the class of n. The book doesn't publish solutions: there was nothing to compare against, and each square was checked by hand.
4. **Problem 8.31 (a).** If 16 ≡ 1 (mod k), every power of 16 leaves remainder 1 and the number is congruent to the sum of its base-16 digits, like 10 with 9 in reading 2. That happens if k divides 16 − 1 = 15, that is, with k = 3, 5 and 15. For any other k it fails for the number written "10" in base 16: it's worth 16 and its digits add up to 1, and 16 ≡ 1 (mod k) only if k divides 15. The book doesn't publish solutions: there was nothing to compare against.

## Congruences in Levin

1. The book has the solution to Example 6.2.4, and it isn't copied here. With the table in reading 1, 3⁶ ≡ 1 (mod 7) and 123 = 6 · 20 + 3, so 3¹²³ ≡ 3³ ≡ 6. The book uses another cycle: it groups the power three factors at a time and uses the fact that 6² leaves remainder 1. Both reach the same remainder, 6.
2. The rule says that, if a factor d is cancelled from both sides, the modulus n is divided by the greatest common divisor of d and n. In case A, d = 2 and n = 6: the greatest common divisor is 2, and you get 2z ≡ 1 (mod 3), with z ≡ 2 (mod 3). Those are the solutions 2 and 5 modulo 6 that the candidates give.
3. **Exercise 6.** The power leaves remainder 1 modulo 2, 5 and 7, and remainder 0 modulo 9. Modulo 7, for example, 3⁶ ≡ 1 and the exponent is a multiple of 6; modulo 9, the power is a multiple of 9. **Exercise 8.** The first one has no solution: 4z is even and every number congruent to 5 modulo 6 is odd. The second has the solutions 2, 5 and 8. The third has no solution: the squares modulo 4 are 0 and 1. The solutions in Appendix B were compared and they match.
4. **Exercise 11.** With z from 0 to 9, 6z leaves remainders 0, 6, 2, 8, 4, 0, 6, 2, 8 and 4: z = 4 and z = 9 satisfy it. The solutions are z ≡ 4 (mod 5). You can check with 6 · 4 = 24 and 6 · 9 = 54, which end in 4. The book doesn't publish the solution to this exercise: there was nothing to compare against. **Exercise 14.** The congruence is 7z + 5 ≡ 2 (mod 11), that is, 7z ≡ 8. Trying values, 7 · 9 = 63 = 55 + 8, so the remainder is 9. The solution in Appendix B was compared and it matches.

## Induction and candidates

1. **Two proofs.** By induction. Base case: 7⁰ − 2⁰ = 0 = 5 · 0. Step: if 7ᵏ − 2ᵏ = 5j for some k ≥ 0, then

   $$
   7^{k+1} - 2^{k+1} = 7(7^k - 2^k) + 7 \cdot 2^k - 2 \cdot 2^k = 7 \cdot 5j + 5 \cdot 2^k = 5\,(7j + 2^k)
   $$

   The hypothesis is used when replacing 7ᵏ − 2ᵏ with 5j. In one line: 7 ≡ 2 (mod 5), so 7ⁿ ≡ 2ⁿ, and 5 divides 7ⁿ − 2ⁿ. The induction ended up inside the rule for powers, proved once for any pair of congruent numbers.
2. **The rule for 11.** A number with digits a₀ (the units), a₁, a₂, … is a₀ + a₁ · 10 + a₂ · 10² + ⋯. Since 10 ≡ −1 (mod 11), by the rule for powers 10ⁱ ≡ (−1)ⁱ, and the number is congruent to a₀ − a₁ + a₂ − ⋯. For 918 082: 2 − 8 + 0 − 8 + 1 − 9 = −22, which is a multiple of 11, so 918 082 is one too. The division confirms it: 918 082 = 11 · 83 462.
3. **Can it be a multiple?** n² + n + 1 depends only on the class of n, so the candidates are enough. Modulo 5, with n from 0 to 4, it gives 1, 3, 7, 13 and 21, which leave remainders 1, 3, 2, 3 and 1: it's never a multiple of 5. Modulo 7, with n = 2 it gives 7 and with n = 4 it gives 21: it's a multiple of 7 exactly when n ≡ 2 or n ≡ 4 (mod 7). Induction isn't needed: the question is about the classes, and there are five or seven.

## A verdict on the check digit

- **(i)** It's false. Changing one digit for another changes the sum by the difference between the two, and if that difference is 9 the remainder doesn't change. That only happens with 0 and 9: 304162 and 394162 both get check digit 7. The other one-digit errors are caught, because the sum changes by between 1 and 8.
- **(ii)** It's true. It's the contrapositive of "if the record number and the check digit were copied correctly, the check digit matches." The report doesn't say what was miscopied, and it can't know: the check digit may be the wrong one too.
- **(iii)** The first part is true: the sum doesn't depend on the order, so no swap changes the check digit; 304162 and 340162 both get 7. The conclusion is false: the method catches almost all one-digit errors, as the analysis of (i) says.
- **(iv)** It's false. One-digit errors are caught: the digit is multiplied by 1 or by 3, and 3d is a multiple of 10 only if d is. But a swap of adjacent digits changes the sum by 2(a − b) or by −2(a − b), and that's a multiple of 10 when a and b differ by 5. Record number 304162 and 304612, with 1 and 6 swapped, both get check digit 2. The reason isn't enough: 3 must have no factors in common with 10, for single digits, and so must 2, for swaps, and 2 divides 10.

**A check digit that works.** With modulus 10 no weights are enough: to catch every one-digit error, each weight has to be odd and different from 5, and the difference of two odd numbers is even, so a swap of two digits that differ by 5 slips through. With modulus 11, which is prime, it works: weights 1, 2, 3, 4, 5 and 6 and the remainder of dividing by 11. A one-digit error changes the sum by p · d, with p and d between 1 and 10 in absolute value, and 11 doesn't divide that product. A swap of adjacent digits changes it by ±(a − b), which isn't a multiple of 11 either. For 304162: 3 · 1 + 0 · 2 + 4 · 3 + 1 · 4 + 6 · 5 + 2 · 6 = 61 ≡ 6 (mod 11). The price is that the remainder can be 10, which isn't a digit: you need one more symbol or to discard those record numbers.

**What the calculations don't prove.** The analysis covers an error in one digit or a swap of two adjacent digits. With two errors at once, any of the three check digits can let the record number through. Nor does it say which errors the people copying actually make: that would have to be measured with record numbers copied by hand.

**If everything matched.** With weights 1, 3, 1, 3, 1, 3, swapping two digits in positions with the same weight doesn't change the sum: 304162 and 306142, with 4 and 6 swapped in the third and fifth positions, both get check digit 2. If the positions have different weights, the same thing happens as with adjacent digits: it's caught unless the digits differ by 5.

> **Source of the worked solution.** Our own worked solution. The solutions to Exercises 6, 8 and 14 of Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), are published in the book's Appendix B and were compared, without copying them; the one for Exercise 11 isn't published, and neither are those for Problems 8.27 and 8.31 of [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/): there was nothing to compare them against. The remainders, the solutions of the congruences and the three check digits, with every 6-digit record number, were checked with a program.
