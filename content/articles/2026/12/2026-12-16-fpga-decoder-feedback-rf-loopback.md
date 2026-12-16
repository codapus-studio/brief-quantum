---
title: "An FPGA prototype times the full decoder feedback path"
date: "2026-12-16"
importance: B
editorialType: Engineering
topic: Quantum Computing
summary: "A December engineering write-up describes an open-source FPGA prototype that timed the feedback path for a distance-3 surface-code workload. The authors report 446 ± 22 ns as the midpoint and half-range of observed RF-loopback latencies, not a confidence interval. The test exercised real control hardware without live qubits. The write-up’s estimate for a larger distance-21 system is a projection, not a measured result."
seoDescription: "A December engineering write-up describes an open-source FPGA prototype that timed the feedback path for a distance-3 surface-code workload."
evidence: "The December write-up explains an earlier system paper. Distance 3 was measured in RF loopback; distance 21 was projected using decoder benchmarks and different hardware assumptions."
source:
  title: "AWS Quantum Technologies Blog: open-source FPGA decoding feedback"
  url: "https://aws.amazon.com/blogs/quantum-computing/from-qubit-control-to-error-correction-building-an-open-source-fpga-system-for-sub-microsecond-decoding-feedback/"
support:
  - title: "Original system paper"
    url: "https://arxiv.org/abs/2603.16203"
  - title: "IBM: Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

## What the source shows

A syndrome is a pattern of check results that helps a decoder infer likely errors without reading the encoded information directly. Getting a decision back to the control system takes more than running the decoding algorithm: the measurements have to reach it, and the decision has to be delivered. The prototype measures that classical path in loopback, not improvement in logical error rate.

## What to check

When comparing feedback numbers, draw the start and end points first. Separate the measured hardware path from the qubit measurement cycle and the larger-scale estimate.
