# Data Strategy

This repository teaches a provider-safe data strategy for Ellucian Experience development.

## Contract Policy

- UI consumes stable DTOs, not raw Oracle columns or API Designer route shapes.
- Source-specific details stay behind provider adapters.
- Prefer Data Connect pipelines for read-heavy aggregation and shaping.
- Prefer API Designer actions for controlled writes.
- Use Schema Designer when DTO contracts need shared governance or reuse outside this Experience extension.
- Keep `ethosApiKey` and other secrets server-side.

## Training Implication

Manual examples should model stable DTOs and typed UI states. Examples may use local mock data, but they should not imply that local mock shapes are official Ellucian API contracts.

> **Institution-specific input required:** Document approved providers, DTO owners, Data Connect ownership, API Designer ownership, and escalation contacts.
