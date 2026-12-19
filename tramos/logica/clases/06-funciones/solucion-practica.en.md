---
original: c7bb0fb45935
---
# Back to your first prediction

## Functions in the book

The book checks Exercises 1 to 3 on the spot. Here is only what this class adds.

1. From person to number, uniqueness fails: the book says “some people have two phone numbers.” Existence could fail too, with a person who has no phone, and the book doesn’t mention it. From number to person, uniqueness fails again: “some phone numbers belong to multiple people,” as with a landline.
2. That 1 has no image is a failure of existence. That 2 has two images, a and c, is a failure of uniqueness. Either one is enough.
3. With finite domain and codomain of the same size, neither one is required: in {1, 2, 3} → {1, 2, 3}, the function that sends everything to 1 is neither injective nor surjective. But it can’t be only one of the two. If it’s injective, the n rows put their n ✓ in different columns, and since there are n columns, none is left empty. If it’s surjective, the n columns need at least one ✓ each, and since there are only n ✓, none can have two. With infinite sets this changes: in Sets, Logic, Computation, §3.2, Example 3.10, “the successor function f : ℕ → ℕ given by f(x) = x + 1 is injective but not surjective,” because 0 is nobody’s image.

## User numbers

1. u = {(lucas, 1000), (mía, 1001), (nahuel, 1002), (olivia, 1001)}. It isn’t a function from U to N: existence fails at pablo, who isn’t in any pair.
2. With (pablo, 1003), u is a function. The preimages are u⁻¹(1000) = {lucas}, u⁻¹(1001) = {mía, olivia}, u⁻¹(1002) = {nahuel} and u⁻¹(1003) = {pablo}. It isn’t injective, because of mía and olivia. It’s surjective: no preimage is empty.
3. The system can’t know whether to show mía or olivia. Uniqueness fails for the inverse at 1001, which has two images.
4. Changing a number within N isn’t enough: there are five users and four numbers, so there’s always a collision left. You have to add a number, for example 1004, and give it to olivia (or to mía). With N' = {1000, 1001, 1002, 1003, 1004}, u is bijective and its inverse is {(1000, lucas), (1001, mía), (1002, nahuel), (1003, pablo), (1004, olivia)}. Each number has a single row with one ✓.
5. No. An injective function from U to N would put its five ✓ in different columns, and N has four columns. It’s the pigeon argument.

## Chaining functions

1. name ∘ owner = {(a1, lucas), (a2, olivia), (a3, mía), (a4, lucas)}. It assigns each file the name of its owner.
2. It isn’t injective: (name ∘ owner)⁻¹(lucas) = {a1, a4}. It isn’t surjective onto U: the preimages of nahuel and of pablo are empty. name is bijective, but it receives what owner gives it, and owner already had a collision, (owner)⁻¹(1000) = {a1, a4}, and doesn’t reach 1002 or 1003. A bijection applied afterward doesn’t undo a collision or cover what doesn’t reach it.
3. No. owner ∘ name would first apply name, which gives a user, and then owner, which expects a file. To compose g ∘ f, the images of f have to be in the domain of g.
4. The four questions of Levin’s Exercise 20:
   - **If f and g are injective, g ∘ f is injective.** Take x and x' with g(f(x)) = g(f(x')). Since g is injective, f(x) = f(x'). Since f is injective, x = x'.
   - **If f and g are surjective, g ∘ f is surjective.** Take any z in C. Since g is surjective, there is a y in B with g(y) = z. Since f is surjective, there is an x in A with f(x) = y. So (g ∘ f)(x) = z.
   - **If g ∘ f is injective, f is injective, and g may not be.** If f(x) = f(x'), then g(f(x)) = g(f(x')), and by the injectivity of g ∘ f, x = x'. For g, an example: f: {1} → {a, b} with f(1) = a, and g: {a, b} → {5} with g(a) = g(b) = 5. g ∘ f is injective because its domain has a single element, and g isn’t.
   - **If g ∘ f is surjective, g is surjective, and f may not be.** Each z in C is g(f(x)) for some x, so it’s the image of f(x) under g. With the same example, g ∘ f is surjective onto {5} and f doesn’t reach b.

## A verdict on the download codes

The preimages in the sample are {report.pdf, photos.zip} for 41, {report-v2.pdf, key.txt} for 17, {backup.tar} for 08 and {notes.md} for 63.

- **(i)** The conclusion and the reason are correct. Each file is in a single row with a single code: it’s a function. Two files sharing 41 makes it not injective; it doesn’t stop being a function.
- **(ii)** The conclusion is correct, but the reason doesn’t support it. It isn’t injective because of the collisions at 41 and at 17. That 00 has no preimage shows it isn’t surjective, which is another property. In fact, six files can never cover a hundred codes.
- **(iii)** It’s false. report-v2.pdf also gives 17. A matching code says the file is in the preimage of 17, not which of its elements it is.
- **(iv)** It’s false. With more codes than files, an injective function is possible, but not required: the program could still give two files the same code. The pigeon argument goes only one way. It guarantees a collision if there are more files than codes, but it doesn’t guarantee there are no collisions if there are fewer.

**The sample.** It’s neither injective (41 and 17) nor surjective (00, among others). To make it injective you have to change at least two codes, one from each collision: for example, those of photos.zip and key.txt, to codes that aren’t in the sample. With just one, the other collision remains.

**The 250 files.** Yes, you can be sure that two share a code, with or without the sample: there are 250 files and 100 codes. A function from a set of 250 elements to one of 100 can’t be injective.

**What the table doesn’t prove.** The table shows six pairs, not how they were worked out. It doesn’t prove that the program is a function of the content: that the same content always gives the same code, and that the code doesn’t depend on the file name. It says nothing about the other 244 files either, or about whether someone can craft a file with the code they want. With a hundred possible codes, trying files until one fits would be enough. A good verdict says that a matching code is useful for noticing download errors. To trust it against someone who changes the file on purpose, you have to know how it’s calculated and how hard it is to craft a file with a given code. Even so, as long as there are more possible files than codes, a match never proves the file is the same.

To add a seventh file without breaking injectivity, it’s enough to give it a code that none of the six uses. With 101 files it can’t be done: there are more files than the 100 codes.

> **Source of the solution.** Our own solution. Problems 3.5 and 3.6 of Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and Exercise 20 and Reading Question 2 of Oscar Levin don’t have published solutions: there was nothing to check against. Each function was checked by going through its rows and columns. The successor example is quoted from Example 3.10 of Sets, Logic, Computation, §3.2. The answers to Levin’s Exercises 1 to 3 stay in the book and aren’t copied.
