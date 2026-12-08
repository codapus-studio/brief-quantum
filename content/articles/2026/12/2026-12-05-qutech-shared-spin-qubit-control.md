---
title: "Spin-qubit shuttling: QuTech’s shared-control link"
date: "2026-12-05"
importance: A
editorialType: Research
topic: Quantum Computing
summary: "QuTech connected two germanium spin-qubit registers with a shuttling lane controlled by four shared lines. One trip between dots about 1.4 micrometres apart took around 105 nanoseconds. The measured overlap with an ideal entangled state was 61–67%; the higher 82–92% range is an estimate after adjusting for preparation, readout and recovery errors. Sharing wiring could simplify larger chips, but this experiment does not show how a larger network handles competing transfers. The timing is for the shuttle, not the complete entangling and measurement sequence."
seoDescription: "QuTech used four shared control lines to shuttle a spin qubit between germanium registers. The measured Bell-state fidelity was 61–67%."
evidence: "Peer-reviewed hardware study · Published 4 December; two-register prototype."
source:
  title: "QuTech: Shared control to move and couple qubits"
  url: "https://qutech.nl/2026/12/04/shared-control-to-move-and-couple-qubits/"
support:
  - title: "Nature Nanotechnology: Original research paper"
    url: "https://www.nature.com/articles/s41565-026-02319-6"
  - title: "IBM Quantum Learning: A Bell-state lesson and video"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-mechanics-basics"
---

## What is being measured?

A Bell state is an ideal joint state of two entangled qubits. Fidelity measures how closely the prepared state matches that target. It is a different quantity from the time needed to move the spin or the fraction of operations that meet a service target.

## What scaling would need to show

For a larger device, shared lines reduce the number of separately driven connections only if the resulting routes can be scheduled with adequate parallelism and fidelity. Those system-level questions are outside this two-register result.
