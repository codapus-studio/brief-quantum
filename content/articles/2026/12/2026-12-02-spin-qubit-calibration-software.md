---
title: "Quantum Machines makes spin-qubit calibration more repeatable"
date: "2026-12-02"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: Quantum Computing
summary: "Quantum Machines combined a structured device description with reusable routines for tuning spin qubits. In platform terms, one layer maps the device to physical controls and the other runs the calibration steps. The company reports use in labs through two-qubit gates, but its own silicon-chip results were still pending at announcement. The useful idea is a repeatable workflow that can recover from drift, not a claim that calibration has been solved across devices."
seoDescription: "Quantum Machines combined a structured device description with reusable routines for tuning spin qubits."
evidence: "Vendor software release · Lab tests reported by vendor"
source:
  title: "Quantum Machines’ published release"
  url: "https://www.einnews.com/pr_news/960232223/quantum-machines-unveils-open-source-software-to-accelerate-spin-qubit-research"
support:
  - title: "Open-source QUAlibrate project"
    url: "https://github.com/qua-platform/qualibrate"
  - title: "Calibration workflow examples"
    url: "https://github.com/qua-platform/qualibration-libs"
---

## Treat calibration as a workflow

Ask what inputs a run depends on, which measurements validate each step, and whether reusing old settings saves time or hides a failed assumption. Compare time to recover and quality after recovery separately.
