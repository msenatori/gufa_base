---
original: cdc6354549aa
---
**Allowed help:** none on your first attempt at each block, with paper and these instructions. When you close each block, documentation: the indicated section of Levin's *Discrete Mathematics* and its published solutions, and the Wikipedia table in "Modulo." To check calculations in a language, Python or a browser console, only after you write down what you expect to come out.

# Remainders on paper and in code

Before each division, write down the multiple of n you're going to use. Before opening one of the book's solutions, the worked solution or a console, write down what you expect to see. Keep your attempts even if you correct them.

## Remainders and classes in the book (35 min)

Open [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), by Oscar Levin.

1. Read *Divisibility* up to Example 6.2.1. Before opening its solution, decide each of the nine claims on paper and write down why. Then compare. Which one surprised you, and why?
2. Go on with *The Division Algorithm* and *Remainder Classes*. Before reading the solution to Example 6.2.2, write the five classes modulo 5 with two negative numbers in each. Which class is −6 in? Why does the book say it isn't in the class of 1?
3. Read *Congruence Modulo n* and *Congruence and Divisibility*. The book proves the other direction, from "n divides a − b" to "same remainder," with a different argument from the one in reading 2. What does each one use? Which one convinces you more, and why?
4. **Exercise 4** (*Exercises*). What is the largest n such that 16 and 25 are in the same remainder class modulo n? Write that class and give a number greater than 100 that is in it. The book doesn't publish the solution: write down how you checked it.

**To pick up again**, keep your predictions for Example 6.2.1. When you come back, explain without looking why 0 doesn't divide 5 and 5 does divide 0.

## Negative numbers and the % operator (40 min)

Our own cases.

1. Write the division with remainder, a = q · n + r with 0 ≤ r < n, of 47, −47, 0, −6 and −1, all by 6.
2. In the table in ["Modulo"](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), under *In programming languages*, look up which kind of division the % operator uses in Python, JavaScript and C. With that, predict what -47 % 6 gives in Python and in JavaScript. If you have Python or a browser, check it: in Python, with `print(-47 % 6)`; in the browser console, with `-47 % 6`. Write down what you expected and what came out.
3. In *Common pitfalls*, the function that checks whether a number is odd with n % 2 == 1 fails in the languages that keep the sign. For which n does it fail? Write a version that works with all integers and try it with 3, −3, 4 and −4.
4. In the MIT video, two numbers are congruent modulo 10 if they end in the same digit. Does that hold for −3 and 7? And for −3 and 3? Decide with the definition and say for which integers the shortcut works.

**To pick up again**, keep the five divisions and the table of predictions. When you come back, say without looking which of the two languages gives the remainder of division with remainder.

## Proofs with remainders (40 min)

1. **Exercises 1 and 2 from Levin, §6.2.** Prove: if a | b, then a | bc; and if a | b and a | c, then a | b + c and a | b − c. Before comparing the first one with the solution in the book's Appendix B (*Selected Solutions*), write down what you expect it to say. The second one has no published solution.
2. **Squares modulo 4.** Our own case. Prove that the square of any integer leaves remainder 0 or 1 when divided by 4. Split into cases by the class modulo 2. Then decide, without computing any square root, whether 1003 can be the square of an integer.
3. **4- and 7-credit tokens.** Our own fictional case. A test service only accepts tokens worth 4 and 7 credits. Decide from which amount on any amount can be paid and prove it by strong induction. Say which is the largest amount that can't be paid and how you checked it.

**To pick up again**, keep the three proofs. When you come back, explain without looking why 3 needs four base cases.

## A verdict on a load balancer (50 min)

A fictional case. A team distributes requests among 6 servers, numbered 0 to 5, with server = id % 6, in a language that uses truncated division, like C or JavaScript. Because of a sign bug, negative ids sometimes arrive. The team wants two ids that are congruent modulo 6 to always go to the same server. This is their report.

- (i) "Ids 17 and −1 go to the same server, because 17 − (−1) = 18 is a multiple of 6."
- (ii) "With ids from 0 to 599, each server receives exactly 100 requests."
- (iii) "For negative ids it's enough to use the absolute value, server = |id| % 6: that way −1 goes to server 1 and no request is left out."
- (iv) "With negative ids, % gives a number that isn't any server in one out of every six cases."

Write a verdict. For each claim, decide whether the conclusion is true for this program and whether the reason given supports it, with the numbers in view. Propose an expression that does what the team wants and check it with −1, −6, −7, 0 and 17. Close with what your calculations don't prove.

**To pick up again**, keep the verdict and the predictions from the four blocks. Copy your results into the practice submission. After comparing with the worked solution, mark the first difference and redo that reasoning. If everything matches, decide how many servers receive requests if only even ids arrive, with 6 servers and with 5, and explain the difference.

> **Sources for the four blocks.** The first one and Exercises 1 and 2 refer to Oscar Levin, [Discrete Mathematics: An Open Introduction, 4th ed., §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): it's only linked, and its examples, exercises and solutions aren't copied. The second one uses Wikipedia contributors, ["Modulo"](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), sections "In programming languages" and "Common pitfalls," [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), and the MIT OpenCourseWare video, which is only linked. The squares, the tokens and the verdict are our own cases; the tokens and the verdict are also fictional.
