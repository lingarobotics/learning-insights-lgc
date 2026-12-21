# Deployment — Vercel and Vite

**Documentation baseline: v2.0.0**

## 1. Deployment model

Learn With Linga is deployed from the repository root using Vercel. The React application is built by Vite from the `client/` directory. The existing API function remains under the repository-root `api/` directory.

The deployment has two runtime surfaces:

- static frontend output from `client/dist/`;
- the serverless insight collection function at `/api/insights/:dimension`.

The Markdown files must be available to the serverless function at runtime. The root Vercel configuration is therefore part of the content-delivery architecture, not merely a frontend hosting setting.

## 2. Configuration ownership

The repository-root `vercel.json` is the production deployment configuration. It defines the build command, output directory, serverless function inclusion rules and routing behaviour.

The expected build command is:

```bash
cd client && npm install && npm run build
```

The expected frontend output directory is:

```text
client/dist
```

The API function is:

```text
api/insights/[dimension].js
```

The root configuration must include the Markdown content required by the function bundle. If the function cannot access the content directory, a deployed request can fail even when the frontend build succeeds.

## 3. Request routing

The deployment must preserve these routing expectations:

- `/api/insights/:dimension` reaches the existing dynamic serverless function;
- unknown `/api/*` paths return an API 404 rather than the SPA's `index.html`;
- frontend routes fall back to the Vite application entry point when no static file matches;
- public assets are served from the frontend's public output.

Do not move the Vercel project root to `client/` without deliberately redesigning and validating the API and function-bundling configuration. The API currently lives at repository root.

## 4. Build and deployment verification

A deployment review should verify:

1. Dependency installation completes.
2. The frontend lint command completes where configured.
3. The Vite production build completes.
4. `client/dist/` is generated.
5. The deployment includes the serverless API function.
6. The function bundle includes the required Markdown files.
7. A known dimension endpoint returns a JSON collection.
8. An unknown API route returns 404, not HTML.
9. The Home route and direct nested frontend routes load correctly.
10. Public images referenced by an article resolve in production.

A successful frontend build alone does not prove the serverless content endpoint works. Verify both surfaces.

## 5. Local development

The Vite development server serves the frontend. The project also configures local handling for the existing API route through its Vite setup. Use the repository's current scripts and configuration rather than introducing a second local content server.

When a local API request fails, distinguish among:

- frontend dev server not running;
- API middleware not registered or not active;
- invalid dimension slug;
- missing content directory;
- file read or JSON response error.

## 6. Environment and secrets

The insight collection API is filesystem-driven and does not require a database connection. Any unrelated integrations must keep secrets in deployment environment variables and must not place credentials in Markdown, frontend source, or public assets.

## 7. Common deployment failure classes

### Frontend blank or module loading failure

Inspect browser console and network requests, then verify the build output and static serving configuration. A blank screen does not by itself prove a React component defect.

### Build tool not found

Check that dependencies are installed in the `client/` project before running the Vite build.

### API returns an empty or failed collection

Check the deployed function logs, requested dimension slug, filesystem resolution and whether Markdown files were included in the function bundle. Do not infer API health from the frontend deployment status.

### API route returns SPA HTML

Inspect the route ordering and API-specific rewrite/404 rules in the root Vercel configuration. API paths must not fall through to the frontend fallback.

### Images fail in production

Verify that the referenced file exists under `client/public/` and that the Markdown path uses the correct public-root URL and exact filename.

## 8. Release verification record

For a release, record:

- commit or release identifier;
- build result;
- deployment URL and timestamp;
- API smoke-test dimension and response status;
- direct route checks;
- public image checks;
- any known limitations.

Do not write “production verified” unless the deployed frontend and API have both been checked.
