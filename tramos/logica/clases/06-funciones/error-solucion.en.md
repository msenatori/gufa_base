---
original: ca98f55bb1a6
---
# What to keep from the report

1. **Keep.** 1, 2, 3, 4 and 5 each appear once as a first element: existence and uniqueness hold.
2. **Keep.** One collision is enough to refute injectivity: f⁻¹(b) = {1, 3}. f⁻¹(d) = {2, 5} is another one.
3. **Keep.** One empty preimage is enough to refute surjectivity, and f⁻¹(c) is empty.
4. **Keep.** With f(3) = c, the images are b, d, c, a and d. All four letters of B have at least one element arriving. f is still not injective, because of 2 and 5, but the item talks only about surjectivity.
5. **Correct.** Changing the codomain to the range makes it surjective, but it doesn’t touch the pairs: 1 and 3 still collide at b, and 2 and 5 at d. Injectivity depends only on the pairs, so f is still not injective and isn’t bijective. The correct statement is that with codomain {a, b, d}, f is surjective and isn’t injective.
6. **Keep.** An injective function would put five ✓ in different columns, and B has four. There is always a collision.
7. **Correct.** With (2, a), 2 is in two pairs, (2, d) and (2, a), with different images: uniqueness fails and the relation stops being a function. That a was already the image of 4 doesn’t matter. Images can be repeated, but that means two elements of A arriving at the same element of B, not one element of A arriving at two. The correct statement is that with (2, a) the relation isn’t a function, and 2 shows it.

Notice what separates item 5 from item 4. Both change something to cover the codomain, and they manage it. But item 5 also promises injectivity, and changing the codomain doesn’t undo any collision. Between item 7 and item 1 lies the difference between looking at a row and looking at a column: the sentence “images can be repeated” is true, but it was applied to a row. If you signed item 7, build the table with the new pair and look at the row of 2.

> **Source.** Our own application of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §3.2 and §3.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), to the fictional report.
