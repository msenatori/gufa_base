---
original: 938750470c7c
---
# Go back to your first prediction

## Remainders and classes in the book

1. The book has the solution to Example 6.2.1, and it isn't copied here. The two that surprise people most: 0 doesn't divide 5, because 5 ÷ 0 isn't defined; and 5 does divide 0, because 0 = 5 · 0.
2. Remainder 0: {…, −10, −5, 0, 5, 10, …}. Remainder 1: {…, −9, −4, 1, 6, 11, …}. Remainder 2: {…, −8, −3, 2, 7, 12, …}. Remainder 3: {…, −7, −2, 3, 8, 13, …}. Remainder 4: {…, −6, −1, 4, 9, 14, …}. −6 is in the class of 4: −6 = 5 · (−2) + 4. The equation −6 = 5 · (−1) − 1 is also true, but its "remainder" is negative, and that's why the book rules out the class of 1.
3. Reading 2 uses the fact that division with remainder is unique: a = (q + k) · n + r with 0 ≤ r < n is already the division with remainder of a, so its remainder is r. The book divides each term of a − b = k · n by n and says that the remainders have to cancel out. It's the same idea, told without writing out the divisions. The one in the reading makes visible which property is used.
4. **Exercise 4.** 16 and 25 are in the same class modulo n if n divides 25 − 16 = 9. The positive divisors of 9 are 1, 3 and 9, so the largest is 9. Since 16 = 9 · 1 + 7, the class is the class of 7: {…, −11, −2, 7, 16, 25, 34, …}. A number greater than 100 is 106 = 9 · 11 + 7, and you can check it with 106 − 16 = 90 = 9 · 10. The book doesn't publish the solution to this exercise: there was nothing to compare against, and each calculation was checked by hand.

## Negative numbers and the % operator

1. 47 = 6 · 7 + 5. −47 = 6 · (−8) + 1. 0 = 6 · 0 + 0. −6 = 6 · (−1) + 0. −1 = 6 · (−1) + 5.
2. According to the table, Python uses floored division, rounded down, which with a positive divisor gives the remainder of division with remainder, and JavaScript and C use truncated division. Python gives `1`, the remainder of division with remainder. JavaScript gives `-5`: it computes 47 % 6 = 5 and gives it the sign of −47.
3. It fails with negative odd numbers: with n = −3, n % 2 gives −1, which isn't 1, and the function says that −3 isn't odd. A version that works in every language compares with 0, because a remainder of 0 is 0 with any sign: n % 2 != 0. With 3 and −3 it gives true, and with 4 and −4, false.
4. −3 and 7 are congruent modulo 10, because −3 − 7 = −10, even though they end in different digits. −3 and 3 end in the same digit and aren't congruent: the difference is −6. The video's shortcut works for nonnegative integers, because there the last digit is the remainder of dividing by 10. With a negative number, the last digit isn't its remainder: −3 = 10 · (−1) + 7.

## Proofs with remainders

1. **Exercise 1.** If a | b, then b = a · k for some integer k. So b · c = a · (k · c), and k · c is an integer, so a | b · c. The solution in the book's Appendix B does the same and agrees. **Exercise 2.** If b = a · k and c = a · m, then b + c = a · (k + m) and b − c = a · (k − m), so a divides both. The book doesn't publish the solution to this exercise: there was nothing to compare against.
2. **The squares.** If the integer is even, it's 2k and its square is 4k², with remainder 0. If it's odd, it's 2k + 1 and its square is 4k² + 4k + 1 = 4 · (k² + k) + 1, with remainder 1. Since 1003 = 4 · 250 + 3 leaves remainder 3, it isn't the square of any integer. (You can check it with 31² = 961 and 32² = 1024.)
3. **4- and 7-credit tokens.** Sorted by class modulo 4, the first amount that can be paid in each class is 0 in the class of 0, 21 = 7 · 3 in the class of 1, 14 = 7 · 2 in the class of 2 and 7 in the class of 3. In each class, from that amount on everything can be paid, by adding 4-credit tokens. The largest amount that can't be paid is 17, in the class of 1: 17, 17 − 7 = 10 and 17 − 14 = 3 aren't multiples of 4. From 18 on everything can be paid. Base cases: 18 = 4 + 7 + 7, 19 = 4 · 3 + 7, 20 = 4 · 5 and 21 = 7 · 3, one in each class modulo 4. Step: let k ≥ 21 and assume P(j) for every j with 18 ≤ j ≤ k. Since k + 1 ≥ 22, the amount k + 1 − 4 is between 18 and k, so it can be paid, and with one more 4-credit token k + 1 is paid. Four base cases are needed because the step adds 4 and each base case covers only one class modulo 4.

## A verdict on the load balancer

- **(i)** The conclusion is false for this program: 17 % 6 gives 5 and −1 % 6 gives −1. The reason is correct for congruence: −1 = 6 · (−1) + 5, so 17 and −1 are in the same class. That's why the program doesn't do what the team wants.
- **(ii)** It's true. From 0 to 599 there are 600 ids, and each class modulo 6 has exactly 100: r, r + 6, …, r + 594. With nonnegative ids, truncated division gives the remainder of division with remainder, so each class goes to its server. The report doesn't give the reason, and that's it.
- **(iii)** It's true that no request is left out: |id| % 6 is always between 0 and 5. But it doesn't do what the team wants. −1 and 5 are congruent, because the difference is 6, and they go to 1 and to 5. And −1 and 1, which aren't congruent, both go to 1.
- **(iv)** It's false. With a negative id, truncated division gives a result between −5 and 0, and it gives 0 only for multiples of 6. From −1 to −6 you get −1, −2, −3, −4, −5 and 0: five out of every six negative ids give a number that isn't a server.

**An expression that works.** server = ((id % 6) + 6) % 6. With −1 it gives 5, with −6 it gives 0, with −7 it gives 5, with 0 it gives 0 and with 17 it gives 5. −1, −7 and 17 go to the same server, and they're congruent: −7 = 6 · (−2) + 5 and 17 = 6 · 2 + 5.

**What the calculations don't prove.** (ii) talks about ids from 0 to 599, all in a row: with the ids that actually arrive, the distribution may not be even. The fix makes negative ids reach a server, but it doesn't correct the sign bug that produces them, and it doesn't say whether those requests should be served.

**If everything matched.** With 6 servers, even ids only fall in classes 0, 2 and 4: 3 servers receive requests. With 5 servers all 5 receive them, because 0, 2, 4, 6 and 8 leave remainders 0, 2, 4, 1 and 3. With 6, adding 2 never leaves the even numbers; with 5, adding 2 five times gives 10, a multiple of 5, after going through every class.

> **Source of the worked solution.** Our own worked solution. The solution to Exercise 1 of Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), is published in the book's Appendix B and was compared, without copying it. Those for Exercises 2 and 4 aren't published: there was nothing to compare against. The kind of division in each language comes from Wikipedia contributors, ["Modulo"](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The divisions, the results of % in Python 3 and in Node.js, the token amounts and the distribution of ids were checked with a program.
