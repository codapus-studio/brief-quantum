---
title: "Exhaustive fault-pair tests expose failures an average can hide"
date: "2026-12-15"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "A preprint tested neural quantum error-correction decoders against every one- and two-fault combination in its simulated detector models. One graph neural decoder missed 27 of about 1.4 million pairs at code distance 5 and eight of about 18.1 million at distance 7. A training method removed the tested pair failures in several runs. That does not certify three-fault cases at distance 7 or show that a real processor meets the same guarantee."
seoDescription: "Exhaustive fault-pair tests expose failures an average can hide. See what exhaustive simulated fault checks can prove."
evidence: "Dated research reading, 7 December preprint; exhaustive enumeration within a simulation model."
source:
  title: "Research preprint · Certified Training Removes Low-Weight Failures of Neural Quantum Error Correction Decoders"
  url: "https://arxiv.org/abs/2612.11630"
support:
  - title: "IBM primer · Foundations of quantum error correction"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction"
---

A decoder reads signals that indicate something went wrong and chooses a correction. Average performance can hide a tiny set of patterns it always handles incorrectly. This paper enumerates fault pairs in a chosen model rather than trying to infer those corner cases from ordinary samples.

## Research deep dive

The scope of the guarantee is the point. Changing the detector model, allowing larger fault sets or moving to hardware changes what must be verified. Yesterday’s ScaLER read estimated the frequency of rare failures; this study asks whether a specified set of patterns contains any failures at all.
