---
title: "Reducing measurement overhead in a Rigetti error-correction experiment"
date: "2026-12-28"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "A preprint from researchers in Taiwan examines whether omitting intermediate measurements can simplify early quantum error-correction experiments. On a Rigetti 108-qubit processor, a distance-nine repetition code used 17 physical qubits and 144 controlled-Z gates. The best group had four logical bit-flip errors in 500,000 shots. This result measures protection against one type of error at the end of the circuit, not full fault-tolerant error correction during computation."
evidence: "22 December 2026 arXiv preprint by Pei-Hao Liou, Hsin-Yu Yao and Ching-Yi Lai; theoretical noise analysis and actual Rigetti hardware runs, terminal bit-flip protection only. Authors disclose generative AI assistance."
source:
  title: "Pei-Hao Liou et al.: Reducing Measurement Overhead for Near-Term Quantum Error Correction Demonstrations"
  url: "https://arxiv.org/abs/2612.36532"
support:
  - title: "Full preprint: experimental results, Tables V and VI"
    url: "https://arxiv.org/html/2612.36532v1"
  - title: "IBM Quantum Learning: foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

## Why measurements matter

A repetition code spreads encoded information across several physical qubits so that bit flips can be detected through parity checks. In a conventional repeated syndrome circuit, auxiliary qubits are measured multiple times to track faults. Measurements can take longer than gates, leaving other qubits waiting and potentially accumulating noise.

The researchers retained repeated check interactions but omitted intermediate measurements and resets in a simplified circuit. Their mathematical analysis considers specified local noise assumptions and the distribution of errors at the end.

## What happened on real hardware

Across five distance-nine groups the researchers observed 24 logical errors in 1.4 million shots, an aggregate rate of about 1.7 × 10⁻⁵. The best group reached 8 × 10⁻⁶. These are measured terminal logical bit-flip rates; they are not rates for universal quantum computation. The study also illustrates differences among physical layouts, which makes the aggregate result important alongside the best run.

The authors disclose using Gemini for programming assistance and ChatGPT for discussions, analysis, figures and manuscript preparation. The paper describes an accountable hardware experiment and its limitations.

## Learning bridge

A syndrome is information about errors, not a direct measurement of the encoded state. Start with the repetition-code and stabilizer material in IBM's course. Ordinary repetition protects only against certain errors; a full quantum error-correcting code must also handle phase errors and preserve information during operations. The experiment is a step toward simpler demonstrations, not a replacement for full syndrome-based fault-tolerant computation.
