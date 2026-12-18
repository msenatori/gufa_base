---
original: 189523f81220
---
# How do you say that “every” failed?

Go back to the fictional lab from the previous block. The report claimed ∀x (C(x) → K(x)) and turned out false because of laptop e. How do you write what actually happened?

To **negate** is to claim exactly the opposite. The negation has to give F where the original gives T, and T where it gives F, in every possible table and not only in this one.

Use the long conjunction. The original requires all five arrows to hold. For it not to hold, it’s enough for one to fail, any one. “At least one fails” is an existential. The sign ≡ says that two expressions give the same in every table.

¬∀x (C(x) → K(x)) ≡ ∃x ¬(C(x) → K(x))

In class 02 you saw when an arrow fails: true antecedent and false consequent. So the negation becomes this.

∃x (C(x) ∧ ¬K(x))

In words, “some encrypted laptop doesn’t ask for a password.” In the table, laptop e is a witness: the negation gives T exactly where the original gave F.

## A sentence that sounds opposite

“No encrypted laptop asks for a password” is written ∀x (C(x) → ¬K(x)). It looks like the opposite of the report, but laptop a disproves it. In this table the report and this sentence are both false, so neither is the negation of the other. It’s the difference between “neither” and “not both” that you saw in class 01, now with five objects.

With any predicate P, these two rules hold. The negation moves inside and the quantifier changes type.

- ¬∀x P(x) ≡ ∃x ¬P(x)
- ¬∃x P(x) ≡ ∀x ¬P(x)

Follow the diagram with the negation of the report before you finish the case below.

```mermaid
flowchart TD
  accTitle: How to negate a quantified claim
  accDescr: The quantifier in front is swapped for the other one and the negation moves inside. Then what ended up negated is resolved according to its connective.
  A{Which quantifier is in front?} -->|"“for all”"| B["Swap it for “there is”"]
  A -->|"“there is”"| C["Swap it for “for all”"]
  B --> D[Move the negation inside]
  C --> D
  D --> E{What ended up negated?}
  E -->|an arrow| G[Antecedent and not consequent]
  E -->|a conjunction| H[At least one part fails]
  E -->|a disjunction| I[Both parts fail]
```

## Finish the case

“Some encrypted laptop doesn’t have an up-to-date system” is written ∃x (C(x) ∧ ¬D(x)). On your sheet, write its negation with an arrow, in the form ∀x (… → …). Hint: in class 02, C ∧ ¬D described the only failure of an arrow. Which one? Then use the table to decide which of the two is true and which laptop shows it.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html) and [§24.1](https://forallx.openlogicproject.org/html/Ch24.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A fictional domain was added, and the diagram was built from the equivalences in the text.
