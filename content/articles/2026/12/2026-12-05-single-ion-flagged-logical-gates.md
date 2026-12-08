---
title: "A single-ion experiment separates flagged errors from undetected ones"
date: "2026-12-05"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "An ion-hardware preprint studies an encoding that turns many failures into flags, giving a controller information about where a problem occurred. The authors report a logical entangling-gate infidelity of about 0.0019% conditional on no detected erasure, with substantial uncertainty on that estimate. That small number does not count the flagged attempts as successes or measure end-to-end reliability. The engineering question is what a larger system can recover from those flags and what that recovery costs."
seoDescription: "A trapped-ion experiment measures logical gate errors conditional on no detected erasure. See why flagged and undetected errors differ."
evidence: "Research preprint · Submitted 30 November; ion hardware, conditional metric."
source:
  title: "Error-tolerant gate set for single-ion logical qubits"
  url: "https://arxiv.org/abs/2611.40935"
support:
  - title: "IBM Quantum Learning: Detection and post-selection"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-i"
---

## Why a flag is useful

An erasure tells the system where a failure was detected, rather than leaving it with an unexplained wrong result. The paper reports that 99.97% of the errors were flagged in the stated characterization. That is a fraction of errors, not a fraction of all runs. To judge a deployment, ask for the frequency of flags per attempt as well as errors among attempts without flags.
