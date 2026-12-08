---
title: "A quantum hardware test separates state quality from discarded runs"
date: "2026-12-04"
importance: A
editorialType: Research
topic: Quantum Computing
summary: "A new preprint compares two ways of handling noise for a particular encoded quantum operation on real hardware. On two IBM processors, a test of the encoded state cleared the authors’ threshold without discarding any runs for that configuration. Other setups, including the reported IonQ comparison, have different acceptance and routing costs. The measurement certifies a particular property of the prepared state, not the general reliability of a processor. It is a useful case study in reporting how much data you keep as well as what that data demonstrates."
seoDescription: "Compare quantum hardware runs with and without discarded shots, and see what the logical CCZ state-certification test actually measures."
evidence: "Research preprint · Submitted 2 December; experiments on IBM and IonQ hardware."
source:
  title: "Vono, Santos and de Toledo: Error Detection versus Zero-Noise Extrapolation"
  url: "https://arxiv.org/abs/2612.04259"
support:
  - title: "IBM Quantum Learning: Error mitigation"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation"
  - title: "IBM Quantum Learning: Introduction to correcting quantum errors"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/introduction"
---

## What the two approaches do

Error detection attaches a flag to outcomes that an error check rejects. Zero-noise extrapolation uses measurements at deliberately increased effective noise to estimate a less noisy result; it is not error correction. The paper’s test asks whether the state exceeds a threshold that a restricted class of states cannot reach.

## How to read the results

Keep three columns separate: the result of the state test, the fraction of attempts accepted, and the number of measurements used. A good number in the first column can be expensive in the other two. Do not use this experiment to rank the hardware platforms overall.
