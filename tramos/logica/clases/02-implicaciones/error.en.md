---
original: e62f9e4ee5ba
---
# Would you sign this report? (20 min)

**Allowed help:** none. Read the fictional warehouse report. It contains **two wrong claims**. Before calculating, mark which claims you’d sign. For each one you reject, give evidence that refutes it and a correction. Also defend the ones you keep.

The warehouse uses R for “the package is released,” S for “it has a stamp” and W for “it has a waybill.” Each row describes a package. The regulations say, “A package is released only if it has a stamp or a waybill, or both.”

## Inspection report

1. The rule is written $R \to (S \lor W)$. In TTF the release is backed by the stamp.
2. In FTT both backings are present and the package is still in the warehouse. That record is also a violation.
3. The incident log can flag $R \land \neg(S \lor W)$ to catch every violation.
4. With R false, the checks $R \to S$ and $R \to W$ give T whatever the values of S and W.
5. I propose requiring both checks from point 4 to hold at once. In TTT and TFF I get the same verdicts as with the regulations, so the change preserves the rule.

> **Source.** Adapted from P. D. Magnus, Tim Button, Robert Trueman and Richard Zach, [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) and [Chapter 9](https://forallx.openlogicproject.org/html/Ch9.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A fictional report was created to compare rules.
