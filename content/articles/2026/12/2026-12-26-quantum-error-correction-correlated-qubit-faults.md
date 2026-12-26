---
title: "When two qubits fail together, the choice of error-correcting code matters"
date: "2026-12-26"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Giacomo Pantaleoni and colleagues examine how quantum error-correcting codes respond when faults on two physical qubits are correlated rather than independent. In one numerical comparison with the same probability of no error, the median logical error rate for selected correlated pairs ranged from 1.5 times the independent reference for a rotated toric code to about 14 times for the Shor code. Which pair fails and which noise statistic is matched both matter. The study uses mathematical noise models and small codes, not a hardware experiment demonstrating those ratios."
evidence: "22 December 2026 arXiv preprint; numerical maximum-likelihood decoding comparison on small codes with idealized Pauli noise distributions; Figure 5 and Appendix F."
source:
  title: "Pantaleoni et al.: When Two Qubits Fail Together: Quantifying the Logical Cost of Correlation in Quantum Error Correction"
  url: "https://arxiv.org/abs/2612.36297"
support:
  - title: "IBM Quantum Learning: Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
  - title: "Full paper: Section III.4"
    url: "https://arxiv.org/html/2612.36297v1"
---

## The problem with independent failures

A logical qubit stores quantum information across multiple physical qubits so that some physical errors can be corrected. If two qubits share a common control or noise source, their failures need not be independent. This can defeat a prediction based only on the average error rate of one qubit.

## What the authors compared

The paper uses numerical studies of several codes and different error distributions. In its fourth experiment, it compares noise affecting a selected pair simultaneously with independent noise concentrated on the same pair. The probability of no error is matched, rather than matching every property of the noise. The median relative logical error rates differ considerably between codes, and the extended set includes some exceptions where the independent reference does worse. Using another matching rule changes the comparison.

## Learning bridge

Think of redundant servers sharing a power supply: independent failure rates do not describe the risk of losing both at once. The same intuition helps with correlated qubit faults, although quantum error correction uses indirect measurements rather than classical replicas. Start with IBM's introduction to encoding and error syndromes. The key lesson is to characterize joint errors in hardware when choosing a code and decoder, not to assume a single noise model ranks every code correctly.
