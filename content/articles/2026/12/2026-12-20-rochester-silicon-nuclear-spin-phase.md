---
title: "Rochester gives silicon nuclear spins a repeatable phase"
date: "2026-12-20"
importance: B
editorialType: Research
topic: "Quantum Computing"
summary: "Rochester researchers used timed electron drives in a silicon double quantum dot to prepare a repeatable phase in nearby silicon-29 nuclear spins. They then inferred how quickly that collective signal faded by reading the electron system. The authors’ accessible preprint reports nuclear dephasing times around three to four milliseconds under two static magnetic fields. This is a hardware measurement of the nuclear environment, not evidence that electron-qubit gates became more accurate."
seoDescription: "A silicon hardware experiment reads the decay of a collective nuclear-spin signal without claiming better electron-qubit gate fidelity."
evidence: "December Science publication announced by Rochester on 17 December; numerical detail is from the authors’ accessible June preprint."
source:
  title: "University of Rochester: Physicists discover a new way to control nuclear spins in silicon"
  url: "https://www.rochester.edu/newscenter/qudits-nuclear-spin-control-silicon-quantum-computing-737712/"
support:
  - title: "Authors’ preprint: dephasing measurement and Figure 4"
    url: "https://arxiv.org/html/2606.20340v1#S5"
  - title: "Science paper DOI"
    url: "https://doi.org/10.1126/science.aek1747"
---

## Research deep dive

Nearby nuclei contribute to the magnetic environment of the electrons used as qubits. Here the experiment established a repeatable starting phase in the collective nuclear signal, waited, and inferred its fading from the electron readout. Figure 4 in the authors’ preprint reports fitted dephasing times of about 3.0 ms at 1 mT and 3.7 ms at 2 mT. The latter data series has an aliasing caveat. The experiment still used a static magnetic field.

## A phase primer

Picture four equal arrows. If they are spread evenly around a circle, their vector sum is zero; if they point in the same direction, they add. The experiment is not aligning every nucleus perfectly. The example explains why a repeatable phase can make a collective signal easier to detect, and why losing that phase can make it fade even before the individual spins stop moving.
