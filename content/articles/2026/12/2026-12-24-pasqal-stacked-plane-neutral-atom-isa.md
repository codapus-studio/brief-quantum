---
title: "Pasqal proposes stacked atomic planes and a logical instruction set"
date: "2026-12-24"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Pasqal researchers and a collaborator at Freie Universität Berlin propose a neutral-atom quantum processor in which different planes handle loading, measurement and computation. The design separates these operations and uses a logical instruction set to model the schedule and resources needed for a computation. Their analysis estimates a 22-bit adder could run in 3.6 seconds within a 1% failure budget on the proposed surface-code instance. This is an architectural estimate, not a demonstration of that machine running the arithmetic."
evidence: "23 December 2026 arXiv preprint; proposed architecture, compiler-level resource accounting and modeled logical errors."
source:
  title: "Cornillot et al.: Stacked-plane neutral-atom architecture"
  url: "https://arxiv.org/abs/2612.38797"
support:
  - title: "Full paper and logical instruction-set description"
    url: "https://arxiv.org/html/2612.38797v1"
  - title: "IBM Quantum: Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

## Why a logical instruction set matters

A fault-tolerant computation operates on logical information encoded across many physical qubits. Extra qubits called ancillas help detect errors through syndrome measurements. Moving and measuring atoms takes time, so the authors propose short moves between stacked planes rather than long trips across a growing array.

An instruction set connects the algorithm to those physical constraints. The study models a processor with up to 100 distance-seven surface-code patches, then compiles arithmetic at several levels of detail to estimate resource requirements and timing.

## Read the estimate correctly

The projected 3.6 seconds depends on the assumed device, operations and error model. It is not a measured runtime or evidence of demonstrated quantum advantage. The useful engineering lesson is to include scheduling, error correction and movement overhead when translating a logical algorithm into hardware requirements.
