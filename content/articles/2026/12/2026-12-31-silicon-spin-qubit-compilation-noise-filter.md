---
title: "The same quantum operation can have different error rates after compilation"
date: "2026-12-31"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Researchers measured five equivalent ways to compile Clifford operations on a silicon spin qubit using the same calibrated microwave pulse. Two compilations suppressed slow frequency errors better than the others. Near the fitted frequency center, their reported error per Clifford was about 0.0027 compared with 0.0069 for another compilation, despite using more pulses. The protection comes with increased susceptibility at some higher frequencies. This is a real single-qubit hardware experiment, not evidence of a fault-tolerant logical qubit or of the same benefit in a multi-qubit processor."
evidence: "30 December 2026 preprint by Yi-Chao Liu and colleagues; Si/SiGe single-spin qubit experiment plus theoretical noise-filter calculations."
source:
  title: "Gate Compilation as a Circuit-Level Spectral Filter for Detuning Noise in a Silicon Spin Qubit"
  url: "https://arxiv.org/abs/2612.47878"
support:
  - title: "Full paper: measured filter functions and benchmarking"
    url: "https://arxiv.org/html/2612.47878v1"
  - title: "IBM Quantum: monitoring, calibration and benchmarking"
    url: "https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/calibration-jobs"
  - title: "IBM Quantum: simulated noise-learning tutorial"
    url: "https://quantum.cloud.ibm.com/docs/en/tools/qiskit-noise-learning/guides/workflow"
---

## Learning bridge: what is a compiled gate?

A quantum algorithm describes operations on qubits. The compiler translates them into gates that the physical device can actually perform. Different sequences can produce the same mathematical operation when there is no noise.

A spin qubit is controlled using a microwave drive near its resonance frequency. Detuning is the difference between the drive and the qubit frequency. If the qubit frequency drifts slowly, the resulting rotation errors can be correlated across several gates. The order and phases of the physical pulses then matter.

## What the hardware experiment measured

The researchers compare five compilations on one silicon spin qubit. They inject noise at 20 frequencies from 0.05 to 10 MHz and compare the measurements with their theoretical filter functions. Below about 0.5 MHz, two compilations (XY and XmY) are much less sensitive to detuning; around 2.6 MHz, their sensitivity is higher than that of the other three.

Near the fitted center of the detuning measurement the error per Clifford was about 0.0027 for XY and XmY and 0.0069 for ZSX. XY uses about 1.5 times as many physical pulses. The comparison demonstrates why simply counting gates is insufficient when errors are correlated.

## Why this matters for benchmarking

Randomized benchmarking estimates an error rate by running random gate sequences and measuring how reliably they return to the expected state. Here the measured error depends on compilation as well as on the physical pulse. The results address low-frequency detuning, not pulse-amplitude errors or general higher-frequency noise. Extending the method to circuits with two-qubit gates is open work.

Start with IBM's calibration overview, then try the linked noise-learning walkthrough locally. The important distinction is between independent errors that accumulate and correlated errors that can partially cancel.
