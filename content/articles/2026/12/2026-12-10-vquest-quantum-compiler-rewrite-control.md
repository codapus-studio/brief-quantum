---
title: "VQuEST shows how to separate a circuit rewrite from compiler gains"
date: "2026-12-10"
importance: "C"
editorialType: "Research"
topic: "Quantum Computing"
summary: "The VQuEST preprint runs a rewritten quantum circuit through the same Qiskit compiler used for the original before comparing it with the vendor's complete pipeline. That intermediate control helps separate a gain due to the rewrite from a gain attributable to later steps. The authors attribute 26.2 percentage points of a 38.8-point average gap to rewriting in a small set of hardware tests. Five selected circuits, vendor coauthors and summaries chosen after seeing the results limit claims about broader performance."
seoDescription: "VQuEST isolates quantum circuit rewriting from later optimization by testing an intermediate variant with the same baseline Qiskit compiler."
evidence: "Preprint, small selected circuit suite on IBM Heron hardware"
source:
  title: "Searles and colleagues: VQuEST"
  url: "https://arxiv.org/abs/2612.06541"
support:
  - title: "VQuEST full paper: Figure 4 and Section III"
    url: "https://arxiv.org/html/2612.06541v1"
  - title: "IBM Quantum Learning: Circuits and gate operations"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits"
---

## Research deep dive: compare three versions

Compile the original circuit with your baseline, compile the rewritten circuit with that same baseline, then test the full optimization pipeline. The comparison between the first two gives a much cleaner view of the rewriting contribution than a single before-and-after figure. Running variants in the same hardware job helps reduce calibration drift but does not mean that their physical placement was identical.

## A small example

Two consecutive identical CNOT gates on the same pair of qubits cancel in the ideal circuit. Removing the pair is a circuit rewrite; choosing which physical qubits run what remains is a different compiler decision. The example explains the distinction, not the vendor's algorithm or a measured hardware gain. The actual tests cover five selected circuits of 4–10 qubits, not arbitrary circuits.
