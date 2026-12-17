---
title: "Classical approximations revisit three quantum scrambling experiments"
date: "2026-12-17"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "A preprint presents a classical method for estimating selected scrambling measurements from three previously reported quantum experiments. It models part of each circuit directly and uses approximations elsewhere; the authors estimate that its numerical errors are comparable to or below the experimental uncertainties in the cases studied. This tests where a classical baseline can reproduce those particular signals. It does not show that classical computers can simulate the full device state or every scrambling experiment."
seoDescription: "A preprint presents a classical method for estimating selected scrambling measurements from three previously reported quantum experiments."
evidence: "Preprint; classical estimates are compared against selected observables and uncertainties from prior hardware experiments."
source:
  title: "Cárdenas Wuttig et al.: Classical simulation of quantum scrambling experiments"
  url: "https://arxiv.org/abs/2612.25068"
support:
  - title: "Google Quantum AI: worked scrambling experiment in Cirq"
    url: "https://quantumai.google/cirq/experiments/otoc/otoc_example?authuser=96"
---

## What the source shows

Scrambling describes how a disturbance spreads through a quantum system. An out-of-time-order correlator is one way of probing that spread. Reproducing a measured quantity to experimental precision is a narrower goal than reproducing the entire computation, and that difference defines what this comparison can establish.

## What to check

When assessing a quantum-advantage claim, write down the specific observable, tolerated error and classical comparison before comparing systems.
