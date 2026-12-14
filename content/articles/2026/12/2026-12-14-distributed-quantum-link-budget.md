---
title: "A distributed quantum design puts a number on its link budget"
date: "2026-12-14"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "A preprint estimates when a collection of networked quantum modules could match a single larger machine’s runtime on a simulated workload. Its example places a 418-logical-qubit circuit across 19 modules. The matched runtime depends on raw entangled-pair supply of about 2.1 kHz per module and raw Bell-pair fidelity of 97.6%. Those are operating assumptions in a model, not results from an assembled 418-logical-qubit machine."
seoDescription: "A preprint estimates when a collection of networked quantum modules could match a single larger machine’s runtime on a simulated workload."
evidence: "Preprint submitted 10 December; architecture and resource estimates, not deployment."
source:
  title: "Brodutch et al. · A Distributed Fault-Tolerant Quantum Computing Architecture Matching Monolithic Running Times"
  url: "https://arxiv.org/abs/2612.17131"
support:
  - title: "IBM primer · Bell pairs and entanglement"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/introduction"
---

Splitting a machine creates dependencies whenever an operation crosses module boundaries. The design uses shared entangled pairs to support these operations. The arrival rate and quality of those pairs affect whether the modules spend their time computing or waiting.

## Research deep dive

Ask what happens if entangled pairs arrive late or have to be discarded more often. Matching one runtime under a particular link budget is not the same as matching the total physical footprint, nor a guarantee that another circuit partitions as well.
