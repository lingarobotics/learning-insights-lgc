# Debugging — Evidence-Led Investigation

This document records the debugging approach used while developing Learn With Linga. It is a method and historical evidence guide, not a claim that the older screenshots represent the current v2.0.0 interface.

## 1. Investigation principle

Debugging begins with observable behaviour, not a guessed cause. The working sequence is:

```text
Observe → Reproduce → Locate the failing layer → Gather evidence → Verify the cause → Change → Re-test
```

A failure may originate in content, the API, network delivery, React state, Markdown parsing, CSS, build configuration, or deployment routing. Identify the layer before changing code.

## 2. Layer-oriented checks

| Symptom | First evidence to inspect | Possible layer |
|---|---|---|
| Blank application | Browser console, module requests, response MIME types | Build output, static hosting, frontend startup |
| Empty dimension | `/api/insights/:dimension` response and function logs | API, slug, content bundle, filesystem |
| Article image missing | Network request, exact public path, file existence | Markdown reference or public asset |
| Image exists but is invisible | DOM element and computed CSS | Rendering or styling |
| Build command fails | Vercel build log and installed dependencies | Build configuration |
| Contact integration fails | Request/response status and environment configuration | External integration or deployment environment |

## 3. Browser investigation

Use the browser's Console and Network panels to distinguish a JavaScript execution failure from an API response failure or a missing static asset. Record the request URL, status, response type, and relevant console message. Avoid treating a generic blank screen as proof of a React rendering bug.

## 4. API investigation

For a dimension collection, request the existing endpoint directly and inspect: HTTP status, JSON validity, response shape, item count, and whether the expected article is present. If local and production behaviour differ, compare the runtime filesystem/bundle and deployment configuration rather than changing the frontend first.

## 5. Rendering investigation

When Markdown content exists but appears incorrectly, inspect the raw Markdown, parsed element structure, component mapping, and computed CSS separately. For images, verify the path and network response before changing layout rules. For code, compare the raw fenced block with the rendered text.

## 6. Deployment investigation

Read build logs and inspect the generated output. A successful Vite build does not prove the serverless function has its Markdown files. Test the frontend route and the API route independently.

## 7. Historical evidence

The repository contains earlier screenshots under `docs/assets/images/` and development evidence under `client/public/images/development-and-debugging-screenshots/`. These record earlier incidents such as blank UI, build-command errors, image visibility, image sizing, and contact-form delivery. Their purpose is to preserve the investigation context. They should not be used as current product screenshots.

## 8. Incident note template

For a substantial issue, record:

- **Observed behaviour:** what the user or system actually experienced.
- **Reproduction:** steps and environment.
- **Evidence:** logs, requests, screenshots, output or source location.
- **Initial hypothesis:** what was suspected, clearly labelled as a hypothesis.
- **Verified cause:** the cause supported by evidence.
- **Change made:** the smallest correction applied.
- **Verification:** what was re-tested and the result.
- **Residual risk:** anything not tested.

The objective is to preserve the reasoning that made the fix reliable, not merely the final code change.
