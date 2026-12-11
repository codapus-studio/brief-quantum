---
title: "A 30-logical-qubit experiment separates sample yield from sampling score"
date: "2026-12-11"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "An Infleqtion-led preprint ran a circuit with 30 logical qubits encoded in 80 neutral atoms. On the same 88,218 hardware shots, recovering detected atom losses raised accepted outputs from 39 to 1,408 and outputs in the ideal distribution’s support from 8 to 96. The estimated sampling score among accepted outputs was lower with recovery, 6.8% versus 20.5% under strict filtering, with overlapping uncertainty intervals. More useful samples per shot budget is different from higher state fidelity or a demonstration of fault tolerance."
seoDescription: "A neutral-atom study compares strict rejection with erasure recovery, separating accepted quantum samples, useful yield and conditional sampling score."
evidence: "Hardware preprint, shared raw-shot data and reported 95% intervals"
source:
  title: "Cole and colleagues: Logical IQP circuits on a neutral atom processor"
  url: "https://arxiv.org/abs/2612.14493"
support:
  - title: "Full paper: Section III.2 and Table 1"
    url: "https://arxiv.org/html/2612.14493v1"
  - title: "IBM Quantum Learning: parity checks and error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-i"
---

## Research deep dive: keep the denominator visible

Strict filtering kept about 0.044% of shots; recovery kept about 1.60%. An output in the ideal support is one the ideal circuit could produce. That count rose twelvefold at fixed raw-shot cost, but support membership does not establish the full output distribution, entanglement or state fidelity. The two score estimates quantify conditional agreement and have overlapping reported 95% intervals.

## What an erasure is

An erasure tells you which position is missing. In a toy bit block expected to have even parity, the visible values 1, 0 and 0 mean a fourth, missing bit must be 1. An error in an unknown position is harder. The example explains the intuition, not the paper's quantum circuit or a claim that one lost atom per block is always harmless.
