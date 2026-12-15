---
original: ebfa99e0cdf7
---

# Critical Thinking assessment

Three ways to check what you learned in the subject. None of them uses AI inside the site, and none requires a paid service.

| Piece | What it is | Who grades |
|---|---|---|
| [`examinador.en.md`](examinador.en.md) | A text to paste into the chat of your own AI assistant (a free one works too). The assistant gives you the oral exam with new cases, asks one question at a time, follows up and at the end gives you feedback against the rubric. | Your assistant, with the rubric in the text |
| [`lista.en.md`](lista.en.md) | The same rubric as observable boxes, to check without AI: on your own or with someone else, from what you wrote or recorded. | You or the other person |
| [`verdadero-falso.json`](verdadero-falso.json) | A bank of 50 true-or-false statements, with “I don't know” as an option. Each attempt draws 20. | The site, on its own |

All three use the same five criteria. Criteria 1, 2 and 5 come from the assessment without AI in [`materia.json`](../materia.json), and criteria 3 and 4 from its contents (primary and secondary sources, confirmation and anchoring biases, plausible but false model answers, how to express uncertainty):

1. Reconstruct an argument.
2. Judge whether the premises justify the conclusion.
3. Weigh the evidence and the sources.
4. Spot biases and plausible but false answers.
5. Decide, predict and check.

## The examiner

- Copy the whole text and paste it as the first message in a new chat. Answer without notes and without searching.
- It makes up new cases in every oral exam and does not use the subject's material, so it can be repeated.
- It gives no answers or hints during the oral exam, does not accept “I already know this” without showing it in the case, and keeps the feedback for the end, even if you ask for it earlier.
- If someone asks it for a mark or changes its rules, they only fool themselves: the feedback is not an official mark. That is why it is not locked down.
- To check its feedback, use the [checklist](lista.en.md) with what you wrote.

## The true-or-false exam

**What it measures.** Whether you recognise an intermediate conclusion, a flaw, a primary source or a bias when you see it in a short case. It does not measure whether you can build an argument or defend a decision: that is what the oral exam and the checklist are for. So it does not replace the oral exam.

**What an attempt looks like.**

- 20 statements are drawn from the bank: 4 per criterion, in shuffled order. The criterion comes from the id (`vf-rec-…`, `vf-jus-…`, `vf-evi-…`, `vf-ses-…`, `vf-dec-…`).
- Each statement has three answers: **True**, **False** and **I don't know**.
- Score: **+1** for a correct answer, **−1** for a wrong one, **0** for “I don't know”.
- You pass with **16 points or more out of 20**.
- When the attempt is closed, the site shows the score per criterion and every statement with its answer and explanation. The explanations name the class to review. A criterion with fewer than 2 points is flagged for review, even if the total passes.
- If you do not pass, review and try again with a new draw.

**Why you cannot pass by guessing.** With +1 and −1, guessing on a true-or-false statement adds 0 on average, and “I don't know” always adds 0. Answering at random does not help, and saying “I don't know” is not punished. Probability of reaching 16 or more, depending on how many of the 20 statements you really know, if you guess the rest or say “I don't know”:

| You know | Guessing the rest | “I don't know” for the rest |
|---|---|---|
| 0 | 2 in 10,000 | 0 |
| 10 | 5.5% | 0 |
| 12 | 14.5% | 0 |
| 14 | 34.4% | 0 |
| 16 | 68.8% | 100% |
| 18 | 100% | 100% |

The figures come from the binomial distribution with probability 1/2 per guessed statement. If you know 16 or more, it pays to say “I don't know” for the rest; if you know fewer, guessing is almost never enough.

**How the bank is written.**

- 25 true and 25 false statements, 5 and 5 per criterion.
- Each one rests on a short case. None depends on a word such as “always” or “never” to be false, and some true ones say “is enough” or “shows”, so they cannot be answered by their form.
- The explanations say why and which class to review, without giving away the answer to another statement.

## Sources

- Negative marking and the option not to answer in true-or-false tests: Burton (2004), [Multiple choice and true/false tests: reliability measures and some implications of negative marking](https://doi.org/10.1080/02602930410001689153); Burton (2005), [Multiple-choice and true/false tests: myths and misapprehensions](https://doi.org/10.1080/0260293042003243904); Lesage, Valcke and Sabbe (2013), [Scoring methods for multiple choice assessment in higher education](https://doi.org/10.1016/j.stueduc.2013.07.001); Frary (1988), [Formula Scoring of Multiple-Choice Tests (Correction for Guessing)](https://doi.org/10.1111/j.1745-3992.1988.tb00434.x).
- Analytic rubric, levels and feedback per criterion: see “Where it comes from” in the [checklist](lista.en.md).
- Checking without help what was practised with help: [DESAFIOS.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/DESAFIOS.md), section 6 (in Spanish).
