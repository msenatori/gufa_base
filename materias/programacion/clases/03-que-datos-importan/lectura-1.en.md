---
original: 59567e7fe797
---
# From the map to the drawing (6 min)

Fictional case. We want to be able to point to each bridge separately. What has to appear in the drawing?

A **graph** is a drawing of points and connections. Here each point or **vertex** stands for an area where you can walk without crossing a bridge. Each line or **edge** stands for a bridge. Two lines can have the same endpoints.

**Worked example.** I place N at the top, I in the middle and S at the bottom, in a column. I put J to the right of I. An island takes up one point, not the whole outline it had on the map: to choose the next bridge I only need to know where I am.

| Endpoints | One letter per bridge |
| --- | --- |
| N and I | a, b |
| I and S | c, d |
| N and J | e |
| S and J | f |
| I and J | g |

I draw two separate curves from N to I, one with a and another with b. I repeat with c and d between I and S. From J I draw one line to each of the other three points. I do not use arrows: I can come back over the same bridge. If two strokes cross on the paper, that does not create a new area.

**Check.** I count four points and seven lines. That alone is not enough: if I draw e between N and S instead of N and J, I still count seven. That is why I read each letter and its two endpoints and check them against the table.

A **walk** starts at a point and follows connected lines, in order. From N, b and then g lead to I and then to J. From N I cannot start with g: it does not touch N. Check these two attempts with the tip of your pencil and then cover the table.

Source: [Levin ©2013–2019, Graph Theory](https://discrete.openmathbooks.org/dmoi3/ch_graphtheory.html) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Adaptation: the drawing with letters, with our own check.
