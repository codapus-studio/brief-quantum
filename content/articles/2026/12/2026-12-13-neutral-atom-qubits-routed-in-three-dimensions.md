---
title: "Neutral-atom experiments move qubits out of a single plane"
date: "2026-12-13"
importance: B
editorialType: Research
topic: Quantum Computing
summary: "A preprint reports hardware experiments that move neutral atoms above and below their usual working plane. The team measured how transport control preserved qubit coherence in rubidium, then used a separate strontium array to demonstrate block routing over occupied sites. Moved atoms survived one reported swap at a rate of 99.87%. That is atom retention, not quantum gate fidelity, and the experiments do not establish fault-tolerant operation."
seoDescription: "Neutral-atom experiments move qubits out of a single plane. Quantum Brief explains the hardware result and what it does not prove."
evidence: "Hardware preprint, submitted 10 December; coherence and routing measured in separate atom species."
source:
  title: "Research preprint · Three-dimensional coherent transport of neutral-atom qubit arrays"
  url: "https://arxiv.org/abs/2612.17313"
support:
  - title: "QuEra primer · Neutral atoms and optical tweezers"
    url: "https://www.quera.com/neutral-atom-platform"
  - title: "Preprint figures and methods"
    url: "https://arxiv.org/html/2612.17313v1"
---

A neutral-atom processor uses focused lasers as traps. Moving atoms can bring qubits together for operations, but routes confined to one plane have fewer ways to pass occupied sites. In the strontium experiment, blocks used temporary planes above and below the working plane, then returned. The rubidium experiment separately examined how controlling the optical phase helped preserve qubit coherence during vertical motion.

## Research deep dive

Think of retention as checking that a package arrived and coherence as checking that its contents survived. Measuring one does not establish the other. See Figure 3 for the routes and Figure 2 for the coherence measurements; the useful next question is how these primitives behave when combined repeatedly with gates and readout.
