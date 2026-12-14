---
title: "ScaLER tests for rare logical errors without waiting for them"
date: "2026-12-14"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "Ye and Palsberg’s paper, published in Quantum on 9 December, estimates rare logical failures by simulating groups of runs with specified fault counts and reweighting them. A two-hour distance-17 estimate was about 1.51 × 10⁻¹¹; a 96-hour estimate fell to about 7.84 × 10⁻¹². A separate brute-force simulation saw just one failure in about 634 billion trials. The comparison exposes the risk of extrapolation and the imprecision of an estimate based on one event. None of the figures measures quantum hardware."
seoDescription: "ScaLER groups simulated fault counts to estimate rare logical errors. An independent comparison shows what extrapolation can miss."
evidence: "Peer-reviewed 9 December publication, plus author follow-up comparing simulation estimates."
source:
  title: "Ye and Palsberg · Scalable testing of quantum error correction"
  url: "https://quantum-journal.org/papers/q-2026-12-09-2292/"
support:
  - title: "Author follow-up with the independent simulation comparison"
    url: "https://johnye.org/notes/scaler-challenge#summary"
  - title: "IBM primer · Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

A logical failure means error correction could not preserve the encoded information. If it is very rare, most ordinary simulated runs tell you little about how the decoder fails. ScaLER deliberately samples fault counts where failures are easier to study, fits a curve and weights those groups by their expected frequency under its noise model.

## Research deep dive

Precision across repeated runs of one method does not cover bias in the curve used to extrapolate. Nor is one observed event enough to pin down the brute-force rate. The paper’s two-hour comparison also uses different code distances, so it is not a same-workload speed comparison.
