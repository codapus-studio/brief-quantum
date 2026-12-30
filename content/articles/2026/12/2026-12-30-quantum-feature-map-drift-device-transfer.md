---
title: "Quantum feature maps face the same drift problem as ML pipelines"
date: "2026-12-30"
importance: "B"
editorialType: "Research"
topic: "Quantum Computing"
summary: "Tomoya Hayata measured handwritten-digit features on two 156-qubit IBM Heron processors, using 20 fixed circuit realizations across the MNIST dataset. A nonlinear classifier recovered around 90% of held-out digits from measurements after seven circuit steps. The original pixel-based classifiers still performed better, so this is not a demonstration of quantum advantage. The useful engineering result is about drift: normalizing later measurement batches helped on each device, and transferring training data between devices helped when only a limited number of labelled target examples were available."
evidence: "25 December 2026 arXiv preprint by Tomoya Hayata; real IBM quantum hardware measurements over three months and classical classification experiments, not evidence of superior quantum ML accuracy."
source:
  title: "Tomoya Hayata: Drift and cross-device transfer of a quantum feature map on two 156-qubit processors"
  url: "https://arxiv.org/abs/2612.41727"
support:
  - title: "Full paper: experiments and figures"
    url: "https://arxiv.org/html/2612.41727v1"
  - title: "IBM Quantum Learning: data encoding"
    url: "https://quantum.cloud.ibm.com/learning/en/courses/quantum-machine-learning/data-encoding"
---

## What is a quantum feature map?

A feature map transforms the input representation before a classifier sees it. Here the experiment encodes pairs of pixels into a quantum circuit and measures spin responses after a fixed sequence of interactions. Those responses become classical features used to train a classifier. Training the classifier does not require rerunning every circuit for every parameter update.

The experiment measured 70,000 images in total, split between the Kawasaki and Kobe devices, and used the same 20 circuit realizations on both. At the largest training size of 28,000 images per random partition, the nonlinear readout achieved mean accuracies of 92.55% and 90.22%. The same type of readout trained on original pixels achieved 97.02% and 96.78%. The quantum measurements preserve some useful information, but the added processing did not beat the classical baseline.

## Learning bridge: drift and transfer

The features changed over the months of data collection. Subtracting the mean of each measurement batch helped reduce drift, but did not solve every late-batch deterioration. Cross-device scaling recovered only part of the transfer loss. With 1,000 labelled images from the target processor, joint training using data from both devices outperformed using those target images alone in both directions.

Read IBM's lesson on encoding to understand how classical features become quantum rotations. Then consider the same lesson in a conventional ML pipeline: random train-test splits can hide time-dependent drift. Compare a random split with a later acquisition window before deciding whether a deployed classifier can be reused.
