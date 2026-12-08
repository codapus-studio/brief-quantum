---
title: "Qibocal MCP: what an AI agent found while calibrating five qubits"
date: "2026-12-07"
importance: A
editorialType: Research
topic: Quantum Computing
summary: "In a supervised experiment on a five-qubit superconducting chip, a signal that looked like a fault in one qubit moved when the team changed the drive oscillator on a neighbouring channel. The experiment pointed to the control electronics rather than a fixed defect. The same paper shows how Qibocal MCP keeps trial changes separate and records a reviewed diff in Git. These are case studies on one chip, not a productivity comparison, and the server cannot independently tell whether the operator approved a save."
seoDescription: "A supervised five-qubit study traces a readout anomaly to a neighboring drive signal and records calibration changes for Git review."
evidence: "Research preprint · Submitted 1 December 2026; three supervised experiments on one physical superconducting chip."
source:
  title: "Qibocal MCP: connecting LLM agents to an open-source calibration framework"
  url: "https://arxiv.org/abs/2612.01515"
support:
  - title: "Qibocal: Rabi calibration experiments"
    url: "https://qibo.science/qibocal/stable/protocols/rabi/rabi.html"
  - title: "Qibocal MCP project"
    url: "https://github.com/qiboteam/qibocal-mcp"
  - title: "Preprint: Figure 4 and oscillator diagnosis"
    url: "https://arxiv.org/html/2612.01515v1#A2"
---

## Change the suspected cause and see what moves

A drive oscillator produces a reference tone for the microwave controls. When the researchers moved the neighbouring channel's tone, the edge of the anomaly moved too. With that tone outside the scan, the two scans agreed. That's a more informative diagnostic than repeating the same measurement and getting the same anomaly. The troubleshooting session took 54 protocol executions and two hours of hardware acquisition; it was not the separate full-chip recalibration.

## What the save confirms

Trial measurements leave the accepted settings unchanged. The system can show a diff and bind a save token to those exact changes before writing a branch for Git review. The agent itself receives the token, so the token ties the save to the diff, not to an independently authenticated operator. Treat this as a supervised workflow, not a hardware safety layer.
