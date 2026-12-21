---
title: "Extra qubits helped shorten a trapped-ion circuit benchmark"
date: "2026-12-21"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "A preprint from Quantinuum and collaborators uses extra qubits and mid-circuit measurements to fit selected quantum operations into fewer sequential steps. On a 98-qubit trapped-ion device, the adaptive compilation had better estimated fidelity than the chosen baseline for the tested 64-data-qubit circuit family. The reported roughly twofold runtime improvement at the deepest setting was estimated by the scheduler, not timed on the hardware. This is a compilation result for a benchmark, not a general quantum speedup."
seoDescription: "Quantinuum and collaborators benchmark adaptive circuits on trapped-ion hardware, separating measured fidelity from estimated runtime."
evidence: "16 December 2026 arXiv preprint; hardware mirror-circuit measurements and separate software-stack runtime estimates."
source:
  title: "Experimental advantages from tunable space-time tradeoffs in quantum circuits"
  url: "https://arxiv.org/abs/2612.27216"
support:
  - title: "IBM Quantum: a worked example with measurement and conditional control"
    url: "https://eu-de.quantum.cloud.ibm.com/docs/en/qiskit/classical-feedforward-and-control-flow"
  - title: "Figure 8 and hardware benchmark method"
    url: "https://arxiv.org/html/2612.27216v1#S3.SS2.SSS2"
---

## Why more qubits can mean fewer steps

Ancillas are extra qubits used as working space. In an adaptive circuit, measurements made during the computation supply classical bits that can influence later operations. That lets the compiler move some work into parallel steps, but measuring and reacting also costs time. This is a trade between available qubits, depth and the machine’s actual ability to schedule work.

## What was measured

For the selected random-rotation circuit family, the adaptive compilation used eight ancillas with 64 data qubits. Figure 8 estimates process fidelity from hardware runs that combine a circuit with a reversal. The fitted average loss per added rotation was about 3.3% for the adaptive compilation versus 7.0% for the chosen ancilla-free compilation; these are fitted circuit-level quantities, not physical gate error rates. Runtime used estimated routing, scheduling and ion transport. Another device with slower measurements or less parallel capacity could get a different result.
