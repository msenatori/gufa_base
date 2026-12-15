---
original: 9ae584c8b259
---
# A promise for every amount (6 min)

Fictional case. The post office has 3-cent and 7-cent stamps, as many as needed. You pay the exact amount, with whole stamps. Changing the order does not change the distribution.

The promise is this: **for every whole amount from 12 cents on there is at least one payment**. You already saw it in the first class. Look at which part of the proof each word rests on.

| First payment | Adding one 3-cent stamp | Adding another 3 |
|---|---|---|
| 12 = 3 + 3 + 3 + 3 | 15 | 18 |
| 13 = 7 + 3 + 3 | 16 | 19 |
| 14 = 7 + 7 | 17 | 20 |

**What I observed.** From 12 to 20 no amount is missing. The table ends. If I stick to what I see, that it keeps going like this is a conjecture: an idea still to be justified.

**Why I can keep going.** I have three neighbors. Adding 3 to each one gives me the three neighbors that come right after. No gap opens between columns. Besides, the new stamp is always available. Those two reasons work for any column, not only for the ones I drew.

**How I find a distant column.** For 29 I go back three at a time: 26, 23, 20, 17, 14. I start from two 7s and add five 3s: 14 + 15 = 29. With any request above 14, each step back brings me closer to the start. The first time I go down to 14 or less I cannot land below 12: I came from at least 15.

That is looking back: returning to what was promised and checking that the reason is enough. If someone asks me for **every** way of paying, the table does not certify them. For 28 I can hand over four 7s or one 7 and seven 3s. They are two different payments even though the table has a single place for 28.

Before the check, cover the table and rebuild on paper the column that contains 29. Point out which part of the promise depends on having enough stamps.

Adapted from [Michelle Manes ©2018, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/) and from [Oscar Levin ©2013–2019, Induction §2.5](https://discrete.openmathbooks.org/dmoi3/sec_seq-induction.html). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Values from Problem 15 and the step by groups from the end of the theory section. Our own table and the way back from 29.
