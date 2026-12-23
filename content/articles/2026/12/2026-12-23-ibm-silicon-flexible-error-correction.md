---
title: "IBM tests three quantum error-correcting codes on one silicon chip"
date: "2026-12-23"
importance: "A"
editorialType: "Research"
topic: "Quantum Computing"
summary: "The IBM Silicon Spin Qubit Team demonstrates repeated error correction with three different codes on a silicon spin-qubit processor. Its qubits can exchange quantum states with neighbouring qubits, giving the control system more flexibility over which interactions a code can perform on a narrow physical layout. A repetition-code experiment reports fewer than one logical error per million correction rounds. That result is not the error rate of every quantum code on the device. The paper also projects that larger surface codes on the same geometry would still fall short of the error suppression needed for scaling."
evidence: "18 December 2026 experimental arXiv preprint, revised 22 December; measured hardware results and separate model projections."
source:
  title: "IBM Silicon Spin Qubit Team: Flexible quantum error correction in silicon"
  url: "https://arxiv.org/abs/2612.31343"
support:
  - title: "Full paper, including the larger-code projection"
    url: "https://arxiv.org/html/2612.31343v2"
  - title: "IBM Quantum: Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

## Why connectivity matters

A physical qubit is a device that stores quantum information. A logical qubit spreads that information across several physical qubits. An error-correcting code requires particular interactions so that measurements can reveal faults without reading the protected state itself.

On this device, moving quantum states through SWAP operations allows experiments with different codes despite the restricted layout. Leakage detection also helps identify when information has left the intended physical state space.

## Read the scaling result carefully

The repetition code protects against a restricted kind of error; it is not equivalent to a code that protects general quantum information. The authors' simulations of larger surface codes gave suppression factors below one on the projected defect-free layout. A factor above one would mean that increasing code distance reduced logical errors. Extra movement can counteract the benefit of adding qubits.

This is meaningful hardware research, not a demonstration of a scalable fault-tolerant computer. Start with the error-correction course to understand syndrome measurements and the difference between physical and logical errors.
