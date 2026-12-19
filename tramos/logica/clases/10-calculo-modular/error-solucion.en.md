---
original: 6c0e34f07233
---
# What to keep from the notes

1. **Keep.** The product rule lets you replace each factor with its remainder: 2 · 1 = 2. In full: 38 · 25 = 950 = 12 · 79 + 2.
2. **Correct.** The exponent isn't replaced with its remainder. The powers of 3 modulo 10 give 3, 9, 7, 1 and repeat every four steps; since 13 = 4 · 3 + 1, 3¹³ ≡ 3. In full: 3¹³ = 1 594 323, which ends in 3, not in 7. The correct version: 3¹³ ≡ 3 (mod 10), because 3⁴ = 81 ≡ 1 and 3¹³ = (3⁴)³ · 3.
3. **Keep.** Here what gets replaced is the base, which is a number being multiplied: 9 ≡ −1, so 9⁴⁰ ≡ (−1)⁴⁰ = 1. You can check with 9² = 81, which ends in 1.
4. **Keep.** Each digit is multiplied by a power of 10, and every power of 10 can be replaced with 1: 5284 ≡ 5 + 2 + 8 + 4 (mod 9).
5. **Keep.** The same argument, because 10 = 3 · 3 + 1 also leaves remainder 1 modulo 3: 5284 ≡ 19 ≡ 1 (mod 3), and 5284 = 3 · 1761 + 1.
6. **Correct.** Casting out nines compares remainders modulo 9, and two different numbers can leave the same remainder. If someone writes 5284 · 7 = 36 898, the check passes, because the digits add up to 34 as in 36 988, and the calculation is wrong: 5284 · 7 = 36 988. The correct version: if casting out nines fails, the calculation is wrong; if it passes, nothing can be concluded.
7. **Correct.** 4 · 0 = 0 and 4 · 5 = 20 both leave remainder 0 modulo 10, but 0 and 5 aren't congruent modulo 10. The correct version: if 4z ≡ 4u (mod 10), then z ≡ u (mod 5), because when the 4 is cancelled the modulus is divided by 2, the greatest common divisor of 4 and 10.
8. **Keep.** If 9 divides 6(z − u) = 3 · 2(z − u), then 3 divides 2(z − u), and since 3 doesn't divide 2, it divides z − u. With numbers: 6 · 1 = 6 and 6 · 4 = 24 leave remainder 6 modulo 9, and 4 − 1 = 3.

Notice what separates 2 from 3: both change something in a power, but 3 changes the base and 2 the exponent. 7 and 8 cancel a factor that shares divisors with the modulus; 8 also divides the modulus and 7 doesn't. And 6 confuses a rule with its converse: "if the calculation is right, the check passes" is true, and "if the check passes, the calculation is right" isn't.

> **Source.** Our own application of Wikipedia contributors, [Aritmética modular](https://es.wikipedia.org/w/index.php?title=Aritm%C3%A9tica_modular&oldid=174699291) (in Spanish), section "Proposiciones básicas," Propositions 2, 3 and 7, and subsection "Teorema (Criterios de divisibilidad)," and [Prueba del nueve](https://es.wikipedia.org/w/index.php?title=Prueba_del_nueve&oldid=176134120) (in Spanish), introduction, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), to the fictional notes.
