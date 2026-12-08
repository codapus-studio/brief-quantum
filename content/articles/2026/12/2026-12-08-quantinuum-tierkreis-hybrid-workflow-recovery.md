---
title: "Quantinuum adds Tierkreis workflow orchestration to Nexus"
date: "2026-12-08"
importance: B
editorialType: News
topic: Quantum Computing
summary: "Quantinuum’s Nexus 26.2 release adds Tierkreis for coordinating connected tasks across local, cloud and high-performance computing environments. A workflow can prepare a quantum job, submit it and analyse results without placing every step on the same system. The runtime defaults to in-memory state; keeping run state after a stop requires persistent SQLite and the referenced asset storage. The release describes software capabilities, not a hardware performance result or a guarantee against duplicate remote submissions."
seoDescription: "Quantinuum Nexus 26.2 adds Tierkreis for hybrid workflows. Learn what state survives a restart and where remote job deduplication matters."
evidence: "Quantinuum release notes, 7 December 2026, and the tagged Tierkreis v3.2.0 runtime documentation."
source:
  title: "Quantinuum: Nexus Developer Platform 26.2 release"
  url: "https://docs.quantinuum.com/product-updates/posts/platform_12_2026_dev_release/"
support:
  - title: "Tierkreis v3.2.0 runtime files and execution states"
    url: "https://github.com/Quantinuum/tierkreis/blob/v3.2.0/docs/source/tutorial/runtime_state.md"
  - title: "Tierkreis v3.2.0 errors and task restarts"
    url: "https://github.com/Quantinuum/tierkreis/blob/v3.2.0/docs/source/tutorial/logging_and_errors.md"
---

## A graph for mixed workloads

Quantinuum describes using a Python graph to declare dependencies and choose where each task runs. For example, prepare circuit inputs on a local machine, send a job through a provider and analyse the results on a compute cluster. The graph provides a record of the run and its task dependencies. This is classical workflow coordination around quantum computation, not a new quantum algorithm.

## What a restart does and does not prove

The tagged Tierkreis guide distinguishes run metadata from the assets tasks produce. Without persistent runtime state, files can remain even when the runtime no longer knows which tasks produced them. A task restart creates a new attempt and does not overwrite the old one.

A useful design exercise is to model a submission that succeeds remotely but loses its reply before the workflow records the job ID. Before resubmitting, try to reconcile against a stable client reference or a provider job lookup. The release notes and tagged guide do not establish that the runtime automatically deduplicates this case.
