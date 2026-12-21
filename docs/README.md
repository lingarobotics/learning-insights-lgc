# Documentation Index

This directory contains the maintained technical and product documentation for Learn With Linga. Each document has a distinct purpose; the index avoids maintaining several overlapping descriptions of the same system.

## Start here

| Document | Purpose | Read when... |
|---|---|---|
| [`../README.md`](../README.md) | Public-facing project introduction, product overview, key routes, architecture summary and repository map. | You are new to the project or need its concise overall explanation. |
| [`../ARCHITECTURE.md`](../ARCHITECTURE.md) | Architectural boundaries, responsibilities, data contract and explicit non-goals. | You need to understand or evaluate a technical change. |
| [`../SYSTEM_MAP.md`](../SYSTEM_MAP.md) | Repository ownership, runtime flow and route map. | You need to locate the code responsible for a behaviour. |

## Product and interaction documentation

### [UX and Navigation](UX_AND_NAVIGATION.md)

Defines the purpose of each page, the primary and secondary navigation models, the global and local search journeys, reader interactions, browser navigation expectations, and responsive/accessibility principles. It is the reference for understanding the intended user experience.

## Runtime and content documentation

### [System](SYSTEM.md)

Explains how the application behaves at runtime: startup, route composition, collection retrieval, caching, page state, and the boundary between the serverless API and React.

### [Rendering](RENDERING.md)

Explains how Markdown source becomes the visible article list and reader, including section handling, ReactMarkdown mappings, images, code, and CSS presentation.

### [Content Model](CONTENT_MODEL.md)

Explains dimension directories, article file naming, image references, metadata ownership, and the expected authoring workflow.

### [Deployment](DEPLOYMENT.md)

Documents the root Vercel project configuration, Vite build, serverless function packaging, API routing and deployment verification.

## Historical engineering evidence

### [Debugging](DEBUGGING.md)

Preserves the project's debugging approach and selected historical failures. Treat screenshots and incident descriptions as evidence of the period in which they occurred, not as a description of the current UI.

## Documentation assets

- `assets/diagrams/`: maintained system, navigation and search flow diagrams.
- `assets/screenshots/`: current-version product screenshots. Capture fresh images when the UI changes; do not relabel historical screenshots as current.

## Maintenance rules

1. Keep one authoritative explanation for each subject.
2. Update the relevant document when implementation changes alter a route, data contract, content path, or user journey.
3. Keep diagrams synchronized with the implemented flow.
4. Label proposed or deferred features as proposals; do not describe them as current behaviour.
5. Use current screenshot names with a versioned caption and capture date where useful.
6. Do not duplicate the full README in the documentation folder.
