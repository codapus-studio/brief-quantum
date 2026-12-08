---
title: "A bosonic error-correcting code targets strong squeezing noise"
date: "2026-12-06"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "Ayyash and Royer propose a way to encode quantum information in an oscillator so it is less sensitive to a particular distortion called squeezing. Their numerical comparison favours the new code over GKP and binomial codes when squeezing is strong in a fixed direction and the mean photon number is high enough. The result is not a hardware demonstration or evidence that the code beats those alternatives for all kinds of noise."
seoDescription: "A numerical study compares a new bosonic code against GKP and binomial codes for strong squeezing noise in a fixed direction."
evidence: "Research preprint · Submitted 3 December; theoretical construction and numerical comparison, no hardware run."
source:
  title: "Ayyash and Royer: Squeezing-invariant bosonic codes"
  url: "https://arxiv.org/abs/2612.04963"
support:
  - title: "PennyLane: quadratures and continuous-variable operations"
    url: "https://docs.pennylane.ai/en/stable/introduction/operations.html"
  - title: "PennyLane: how the squeezing operation reshapes phase space"
    url: "https://docs.pennylane.ai/en/stable/code/api/pennylane.Squeezing.html"
---

## The intuition

An oscillator has two complementary quantities called quadratures. Picture squeezing as compressing one axis of a shape while expanding the other. The paper asks whether information can be encoded so that this kind of stretching is easier to recover from.

## What the comparison leaves open

The first mathematical construction has a problem: some of its logical operations can take a physical state outside the physical state space. The reported numerical comparison uses a modified, approximately invariant construction. A hardware test would still need to account for state preparation, readout and other noise such as loss.
