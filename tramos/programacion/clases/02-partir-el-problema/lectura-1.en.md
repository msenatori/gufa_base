---
original: 5f06685fab11
---
# A question at each fork

In this fictional post office, **a payment is the number of stamps of each value**. Receiving one 3-cent stamp and one 7-cent stamp is the same payment in either order. If you counted two at the counter, compare the quantities again. In class 3 you will look at which data let you tell two routes apart. If instead we recorded the order in which they were stuck on, we would have two records. The sum of 10 alone does not tell us which of the two things we were asked to count.

To find every payment, I separate those that **use no 7** from those that **use at least one**. Every payment falls on one side, never on both. On the second side I set one 7 aside. I did not promise it was the only one.

## The drawing for 10

Each point says how much is left and which stamps I may still use from there. Each line stands for a decision. A leaf is an end where I already know how the search finishes, even if it finishes badly.

- **10 left; 3 and 7 allowed.**
  - No 7: 10 left; only 3s allowed. Three make 9 and four make 12. I close with no payment.
  - I set a 7 aside: 3 left; 3 and 7 still allowed. Another 7 would overshoot. I complete it with a 3. I close successfully.

At the second leaf I have the payment for the **remainder**. To get back to the original request I recover the 7 I set aside: one 3 and one 7. I check that they add up to 10. There is no other way out: in the first branch I cannot use that 7, and in the second there was no other way to complete 3.

If the remainder reaches zero, I am done: there is exactly one way to add nothing. That is different from still owing money with no way to cover it.

## Try the drawing

Copy it on paper. Cover the beginning and work back from the leaf that works. Uncover it and point to where a decision would have to change to get another payment. Compare with your sheet from the counter. Keep the difference between recording the order and counting stamps. If you get lost in another case, come back to this drawing after you submit your attempt.

> Adapted from Michelle Manes, [Mathematics for Elementary Teachers · Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, and from H. Abelson and G. J. Sussman with J. Sussman, adapted by M. Henz and T. Wrigstad with J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Making change was replaced with 10 cents of postage, with our own drawing and reconstruction.
