---
title: "A 145-qubit learning experiment tests what entanglement adds"
date: "2027-01-02"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Researchers compare a variational quantum learning model with a control that disables only its two-qubit entangling rotations. Across 18 supervised tasks, the full circuit gained 0.0108 in mean test score, but uncertainty across three training seeds includes zero. Training and all learning comparisons were performed in exact simulations. A separate inference experiment on IBM hardware checked the trained circuits against calculated values. The classical random forest baseline scored higher, so the work is evidence about experimental controls rather than quantum advantage."
evidence: "31 December 2026 preprint by Hussain Billah and colleagues, Sonicium Quantum Lab; exact simulated learning and separate IBM Heron inference validation."
source:
  title: "Evaluating the Contribution of Entangling Gates to Variational Quantum Machine Learning"
  url: "https://arxiv.org/abs/2612.50810"
support:
  - title: "Full paper with circuit, ablations and hardware measurement"
    url: "https://arxiv.org/html/2612.50810v1"
  - title: "IBM Quantum learning: entanglement in action"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/introduction"
---

## Learning bridge: change one thing at a time

A variational circuit is a set of quantum operations whose rotation angles are adjusted during training. An entangling operation can make two qubits' joint state behave differently from two separate states. To see whether it contributes to prediction quality, keep the single-qubit rotations trainable in both versions and remove only the entangling operations from the control.

The model uses a shallow circuit on 145 qubits connected by 156 native couplings. Each individual measured observable depends on at most seven qubits in this design, so the authors can calculate it classically without simulating an entire 145-qubit state vector.

## What the results show

The full model's mean test score was 0.7296 compared with 0.7188 for the entanglement-free control. These scores combine different task metrics, not classification accuracy alone. The three-seed 95% interval for the difference was −0.026 to +0.047; one seed had a negative mean difference. Random forest and gradient boosting scored 0.7600 and 0.7542 respectively.

Separately, a hardware inference run used 900 circuits at 1,024 shots each. The trained circuit's 130,500 expectation values correlated at 0.977 with exact simulation, and on the same small hardware subset the readout-corrected mean score was 0.763 versus 0.773 exactly. The quantum processor was not used to train the model.

## Why this matters

The experiment illustrates the difference between showing that a circuit runs on real hardware and showing that the quantum part improves a learning task. The next comparison needs more independent training seeds and stronger validation against leakage. The result should not be read as a general claim for or against entanglement.
