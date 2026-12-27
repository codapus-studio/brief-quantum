---
title: "QuTech demonstrates an optical link between two diamond spin qubits"
date: "2026-12-27"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Researchers at TU Delft have demonstrated entanglement between two tin-vacancy spin qubits connected through separate optical waveguides on a diamond chip. QuTech reports a 99% structural fabrication yield across thousands of waveguides, reducing one obstacle to building many such links. The experiment demonstrates two independently operated nodes, not thousands of functioning qubits. The work, first posted in July, appeared in Science on 24 December."
evidence: "24 December 2026 Science publication and QuTech research announcement; two-node hardware experiment, original preprint 13 July 2026; larger networking rates are projections."
source:
  title: "QuTech: Quantum network link demonstrated between scalable on-chip qubits"
  url: "https://qutech.nl/2026/12/24/quantum-network-link-on-chip-qubits/"
support:
  - title: "Waas et al.: original preprint"
    url: "https://arxiv.org/abs/2607.12002"
  - title: "Science publication (DOI)"
    url: "https://doi.org/10.1126/science.aej9605"
  - title: "IBM Quantum Learning: quantum mechanics and Bell states"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-mechanics-basics"
---

## The hardware problem

A modular quantum computer needs a way to distribute entanglement between its components. These researchers use a defect in diamond called a tin-vacancy centre. It stores a qubit in an electron spin and interfaces with light. Instead of making individually tuned optical cavities, the researchers fabricated broadband waveguides that guide emitted photons.

Two independently operated qubits emit photons that interfere at a beam splitter. A qualifying detection pattern signals successful entanglement. Real-time feedforward operations are used to obtain a consistent target state.

## What was demonstrated, and what was not

The fabricated waveguides had high structural yield, but this is not a measurement of thousands of complete, independently controllable quantum network nodes. QuTech estimates that parallel optical links may eventually support around a thousand entangled pairs per second at metropolitan distances. That is a projection, not the measured rate of this two-qubit experiment.

## Learning bridge

Entanglement means that the combined quantum state cannot be described as separate independent states of the two qubits. Heralding is a classical signal that tells the controller that a particular attempt succeeded. It does not let the qubits communicate faster than light. Start with the Bell-state lesson linked below, then read the paper's sections on photon interference and heralding. For a modular architecture, key metrics include successful pair generation rate, state fidelity and how long the pair can be stored.
