---
title: "Quantinuum demonstrates a live GPU feedback loop for logical quantum operations"
date: "2026-12-02"
published: "2026-12-03"
importance: A
editorialType: Research
topic: Quantum Computing
summary: "Quantinuum connected its Helios trapped-ion processor to an NVIDIA GPU so error-check measurements could be interpreted as the computation ran. The experiment combined operations from a universal gate set with a code that protects eight logical qubits in 30 physical data qubits, not counting other hardware resources. The advance is the working feedback loop, not a claim that the system can already run large practical workloads. Scaling it will test the full control and decoding pipeline."
seoDescription: "Quantinuum connected its Helios trapped-ion processor to an NVIDIA GPU so error-check measurements could be interpreted as the computation ran."
evidence: "Hardware experiment · Preprint submitted 1 December"
source:
  title: "Original Quantinuum research preprint"
  url: "https://arxiv.org/abs/2612.02257"
support:
  - title: "The team’s engineering explanation"
    url: "https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic"
  - title: "IBM lesson and video: correcting quantum errors"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/introduction"
---

## The classical computer is in the loop

Error checks give indirect evidence of what may have gone wrong. A decoder turns that evidence into information the controller can use. For future experiments, look for the distribution of end-to-end turnaround times and whether rare slow decodes constrain the computation.
