---
title: "Quantinuum compiles a Steane-encoded Guppy circuit for Helios-1"
date: "2026-12-09"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "Quantinuum reports using Guppy FT to compile an error-corrected circuit and run it on Helios-1. In its best tested configuration, 71.4% of completed shots returned the expected answer and 90.8% of attempts completed. That implies about 64.8% of all attempted shots returned the expected result. The test shows what the compiler can do on one circuit family; it does not establish a speedup or a general success rate for error-corrected applications."
seoDescription: "Quantinuum compiles a Steane-encoded Guppy circuit for Helios-1. Compare completed-shot success, acceptance and parallel preparation costs."
evidence: "Preprint submitted 7 December 2026; measurements on Helios-1, with 500 attempts per plotted configuration."
source:
  title: "Fault-Tolerant Compilation of Guppy Programs"
  url: "https://arxiv.org/abs/2612.11582"
support:
  - title: "Hardware experiment and timing table"
    url: "https://arxiv.org/html/2612.11582v1#S4.SS3"
  - title: "IBM Quantum Learning: CSS codes and Steane"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/quantum-code-constructions/css-codes"
  - title: "Quantinuum’s guided Steane workflow"
    url: "https://docs.quantinuum.com/workflows/fault-tolerance/"
---

## What the hardware test measured

The researchers ran a circuit and its inverse, so the expected result was all zeros. The paper calls the proportion of completed shots returning that result fidelity. The published rounded figures imply 324 successful outputs among 454 completions, from 500 attempts. This is a known-answer test, not a demonstration of practical linear-system solving.

## Why parallel preparation matters

Steane encodes one logical qubit across seven physical ones. Extra qubits can prepare resources and help detect errors without directly reading the encoded information. The authors’ timing table puts serial preparation with repeated correction at 54% above a serial, no-correction baseline, and parallel preparation with correction at 7% above it. Those figures assume the first preparation attempt succeeds; they do not capture every retry.

Try the local Selene/Stim stage of the linked guide to inspect a simpler encoded teleportation circuit. It is a simulation exercise, not a reproduction of the Helios result.
