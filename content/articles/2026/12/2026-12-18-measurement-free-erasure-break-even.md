---
title: "Erasure correction and logical gates hit different break-even points"
date: "2026-12-18"
importance: B
editorialType: Research
topic: "Quantum Computing"
summary: "Gina Warttmann and colleagues simulate circuits that correct erasures, errors with a known location, without measuring qubits during the correction procedure. In their noise model, encoding and correction break even above 1% physical error, several logical gates above 0.1%, and the logical T gate around 0.1%. Below each threshold, that operation’s simulated logical error is lower than its physical counterpart. The preprint is not a hardware demonstration or a system-wide error threshold."
seoDescription: "Simulated measurement-free erasure correction protects an encoded state at a different error threshold from logical gates."
evidence: "arXiv preprint submitted 16 December; the operation-specific results come from numerical simulations under erasure-dominated noise."
source:
  title: "Gina Warttmann et al.: Measurement-Free Quantum Error Correction of Erasure Errors"
  url: "https://arxiv.org/abs/2612.26230"
support:
  - title: "IBM Quantum Learning: Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

## Research deep dive

The starting code represents one logical qubit using four physical qubits. Extra qubits carry the information used for correction instead of requiring a mid-circuit measurement. The T gate’s simulated circuit needs more than 30 qubits and 300 two- or three-qubit gates, illustrating the cost of operating on the protected state.

## How to read Figure 3

At each crossing, the simulated encoded operation and the corresponding physical error rate are equal. Compare crossings operation by operation: a working encoding circuit is not evidence that every gate benefits at that same error rate.
