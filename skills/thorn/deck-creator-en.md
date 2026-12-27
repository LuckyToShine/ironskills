---
name: deck-creator-en
description: Turns a formula sheet, study guide, notes or topic into a multiple-choice quiz as a .txt file ready to import as a deck into THORN (þorn). Uses plain math notation the game formats (fractions (a)/(b), powers x^(n-1), raiz(x), raiz n de (x), lim (x->a)). Use when the user asks to create a deck, quiz, flashcards or questions for THORN in English.
---

# Deck creator (English)

Turn the attached material (formula sheet, study guide, notes or topic) into a
multiple-choice quiz and deliver it as a .txt file (no Word or document).

## Format (required, it is imported into the game)
- Each question starts with "Q: "
- Each wrong answer starts with "- "
- The correct answer starts with "* "
- Exactly 1 correct answer and 3 wrong ones per question
- One blank line between questions
- No numbering, no headings, no explanations or extra text in the file

## Symbols and formulas (the game formats them like this)
- Do NOT use Greek letters or Unicode symbols: write pi, delta, theta, omega, alpha, mu
- Fractions: numerator and denominator ALWAYS in parentheses: (v^2)/(r), (1)/(x + 1). Never \frac or LaTeX
- Powers with ^; if the exponent is more than one number or letter, wrap it in parentheses: x^2, x^(n-1), e^(3x)
- Subscripts with _: I_1, omega_2, F_(net)
- Square root: raiz(x). Root with an index: raiz n de (x), raiz 3 de (x) (the game reads these Spanish keywords, keep them as written)
- Limits: lim (x->a) and lim (x->infinito) (keep "infinito" as written, the game turns it into the infinity sign)
- Derivatives: d/dx (x^2), f'(x), f''(x), (dy)/(dx), (d^2y)/(dx^2)
- Functions: sin(x), cos(x), tan(x), ln(x), log base a of x

## Option quality (very important)
- The correct answer must NOT be the longest. All 4 options should be about the same length; if the correct one is long, lengthen the wrong ones with believable details
- Wrong answers must be realistic mistakes a student would make (inverted formula, wrong unit, mixing up a similar concept, forgetting a square), NOT absurd or joke options
- The correct answer must not be the only one with a different tone, the only "nuanced" one or the only one that sounds technical
- Do not use "all of the above" or "none of the above"
- Do not repeat exact words from the question in the correct answer that give it away
- In numeric problems, wrong answers should come from typical calculation errors (not converting units, dividing instead of multiplying, forgetting to square)
- Vary the position of the correct answer (not always in the same place)

## Content
- Cover ALL topics, concepts, formulas and exercises in the material
- Check that every correct answer is really correct and the calculations are right

Before delivering, go question by question and check the format, symbol and
option quality rules are met.
