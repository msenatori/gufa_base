---
original: 98beec0dc3c7
---
# What to keep from the report

1. **Keep.** The "for every n ≥ 20" goes in the claim, not inside P(n). P(23), for example, says that 23 credits can be paid, and they're paid with 5 + 6 + 6 + 6.
2. **Keep.** The 6-credit tokens you can use for 19 are 0, 1, 2 or 3, and what's left, 19, 13, 7 or 1, would have to be paid with 5-credit tokens. None is a multiple of 5. That's why the claim starts at 20.
3. **Keep.** The five computations are right: 20, 15 + 6, 10 + 12, 5 + 18 and 24.
4. **Keep.** With k + 1 ≥ 25, k + 1 − 5 ≥ 20, and since 5 ≥ 1, k + 1 − 5 ≤ k. With numbers: for 25 it uses 20, for 29 it uses 24 and for 30 it uses 25, which already came from the step.
5. **Correct.** Adding a 6-credit token, the step uses k + 1 − 6. For k + 1 = 25 that's 19, which comes before 20 and can't be paid. You need six base cases, from 20 to 25, with 25 = 5 · 5, and the step from k + 1 ≥ 26. The correct version: with a 6-credit token you need six base cases.
6. **Keep.** From 20, the step of 5 gives 25, 30, 35 and so on. For 21 it would use 16, which isn't covered. The other amounts are still true, but they wouldn't be proved.
7. **Correct.** The proof shows that each amount can be paid, not that there's only one way. 30 = 5 · 6 = 6 · 5, and 60 can be paid with twelve 5-credit tokens, with ten 6-credit tokens or with six 5-credit and five 6-credit tokens. The correct version: the proof gives one way to pay each amount from 20 on, and there may be others.

Notice what separates 5 from 4. Both talk about the case the step uses, but 4 checks that it's between 20 and k, and 5 takes for granted that the base cases don't depend on how far back the step goes. 7 confuses two things that were different in class 06: that something exists and that it's unique. If you signed 7, find three ways to pay 90.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), Appendix B, §B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to the fictional report.
