---
original: 6e991f40324e
---
# Decide with an office’s VLANs

To decide the properties of a finite relation, follow these steps.

1. **Write the relation as a list of pairs** or as a table. If the condition holds in both directions, write down both pairs.
2. **Reflexive:** check the diagonal. Look for an element without its pair (x, x). If you find one, name it.
3. **Symmetric:** look for a pair (x, y) without its way back (y, x). If there isn’t any, say how you went through the list.
4. **Transitive:** go through the paths of two arrows, including the ones that come back to the starting point. Look for one without its shortcut. If there are no paths, the relation is transitive.

In Zach’s words, a relation “that is reflexive, symmetric, and transitive is called an **equivalence relation**.” Equality is the simplest example.

Always write down the pair or the path that decides each answer. That way someone else can check it without redoing everything.

## Try it without a model

Imagine an office. Four devices, register, printer, nas and phone, are spread over three VLANs (virtual networks).

- VLAN 10: register and printer.
- VLAN 20: printer and nas.
- VLAN 30: phone.

The relation V is “is on some VLAN with.” Each device is on some VLAN with itself.

Decide on paper and write down which pair or which path decides each answer.

1. Write V as a list of pairs. How many does it have?
2. Is it reflexive?
3. Is it symmetric?
4. Is it transitive?

Then imagine that the printer leaves VLAN 20. Decide 4 again and say whether V becomes an equivalence relation. Save your answers before the check.

## Takeaways

- A relation is a set of ordered pairs: (x, y) and (y, x) are different pairs.
- Reflexive, symmetric and transitive are universals with an arrow. One element, one pair or one path of two arrows is enough to refute each one.
- Q is symmetric if Q ⊆ Q⁻¹ and transitive if Q ∘ Q ⊆ Q. A path that comes back to the start requires a loop.
- A relation with no paths of two arrows is transitive, because nothing can be a counterexample.

> **Source.** Adapted from Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 (Definitions 2.3 to 2.5) and §2.3 (Definition 2.10, whose wording is quoted), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The definitions were turned into a procedure by hand with our own fictional case.
