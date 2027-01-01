---
title: "Keeping multiple microwave drives in phase for quantum control"
date: "2027-01-01"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Researchers in Singapore demonstrate a microwave controller that can shape five overlapping frequency signals and maintain a common phase reference. Calibrating each tone separately predicted the combined waveforms with a reported complex-envelope RMS error of 0.682%. They also synchronized two controllers within one pulse train and used microwave phase to select a spin measurement in diamond. These are electronics and spin-control experiments, not measurements of multi-qubit gate fidelity or a demonstration of a fault-tolerant processor."
evidence: "30 December 2026 preprint by Shihao Ru, Haifei Wang, Jiakai Chen and Weibo Gao, NTU and Centre for Quantum Technologies; measured electronics waveforms and nitrogen-vacancy spin ensemble experiments."
source:
  title: "Phase-Coherent Multitone Microwave Generation for Quantum Control"
  url: "https://arxiv.org/abs/2612.47915"
support:
  - title: "Full paper with figures and calibration details"
    url: "https://arxiv.org/html/2612.47915v1"
  - title: "IBM Quantum: state vectors and quantum phase"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information"
---

## Learning bridge: timing becomes phase

A microwave signal oscillates many times per microsecond. Its phase describes where in that oscillation it is at a given moment. For a 100 MHz signal, one cycle lasts 10 ns, so a 1 ns timing shift corresponds to 36 degrees. Quantum control pulses use phase to specify rotation directions; a timing difference can therefore become a rotation error.

## What the hardware measured

The team measures five shaped tones on a common electrical output. After calibration, combined waveform prediction had a 0.682% root-mean-square complex error in one test. A second measurement compares combinations of three equally spaced tone phases with a 0.342-degree RMS error. Those combinations cancel a common timing offset; they are not the error of every individual phase.

Two separate controllers shared a frequency reference and trigger. Within one delay-compensated pulse train their mean arrival difference was −0.281 ns, but independent software starts did not preserve the same phase relationship. A separate diamond spin-ensemble experiment demonstrated that changing the final microwave phase changes which part of the spin coherence is measured.

## Why this matters

Precise timing, calibration and phase repeatability are requirements for a quantum control stack. They are distinct from the ability of the controlled qubits to run useful algorithms. Start with the linked state-vector lesson and express a relative phase as a complex-number angle; then consider what changes when the measurement basis is rotated.
