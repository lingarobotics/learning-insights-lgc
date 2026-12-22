# Failure & Fix — ReactMarkdown GFM Table Rendering: An AI-Leveraged Debugging Journey

## 1. Context

While developing and maintaining my learning insights publishing platform, **Learn With Linga**, I noticed a Markdown rendering issue while checking the production website.

Learn With Linga includes a collection of technical insights and engineering documentation. These articles are maintained as Markdown files and rendered dynamically through the frontend.

The platform uses:

- **Frontend:** React with Vite
- **Content:** Markdown files
- **Rendering:** `react-markdown`
- **Markdown enhancement:** `remark-gfm`
- **Backend:** Vercel serverless functions for the platform's API requirements

One important part of the platform is presenting technical information in a readable format. Some articles contain tables to explain comparisons, technical decisions, implementation details, and structured information.

However, I noticed that Markdown tables were not being rendered as actual HTML tables.

The Markdown content was available, but the expected table presentation was missing.

This became a small but useful debugging journey involving:

1. Identifying the problem through production verification.
2. Leveraging AI to investigate the React implementation.
3. Inspecting the actual source code instead of assuming the cause.
4. Using the terminal to verify the installed dependency.
5. Understanding the difference between installing a package and integrating it into a rendering pipeline.
6. Applying the implementation change.
7. Verifying the result in the browser.

The interesting part was not simply installing a package. It was understanding why the existing rendering implementation did not recognize the Markdown table syntax.

---

## 2. Initial Observation — Markdown Tables Were Not Rendering

While checking the production website, I noticed that Markdown tables were not appearing as properly formatted tables.

The content itself was present, but the expected table structure was missing.

This immediately raised a technical question:

**Was the problem with the Markdown content, the React rendering implementation, or the Markdown parser configuration?**

I did not immediately modify the Markdown files or change the API implementation.

Instead, I started by identifying the frontend component responsible for rendering the articles.

The relevant component was:

`client/src/pages/InsightsPage.jsx`

This component was responsible for rendering the Markdown content using `ReactMarkdown`.

### Before the investigation

The issue was visible in the rendered article:

![Production screenshot showing Markdown tables not rendered correctly](/images/development-and-debugging-screenshots/issue-spotted-while-checking-production-GFM-not-rendered-as-table.png)

This was the starting point of the investigation.

I needed to identify where the Markdown content was being interpreted and whether the rendering pipeline supported GitHub-Flavored Markdown (GFM).

---

## 3. Leveraging AI — Starting With the Actual Implementation

Instead of randomly changing the frontend, I leveraged ChatGPT as a debugging and reasoning assistant.

I shared the relevant `InsightsPage.jsx` implementation so the investigation could begin with the actual source code rather than assumptions about how the platform worked.

The objective was not to ask AI for a generic solution to Markdown rendering.

The objective was to understand the implementation already present in my project.

I wanted to establish:

- Which component was responsible for rendering Markdown?
- How was `ReactMarkdown` configured?
- Were custom Markdown components already implemented?
- Was there an existing table renderer?
- Was GitHub-Flavored Markdown support integrated?
- Was the issue related to parsing or presentation?

This distinction mattered because the project already had custom rendering logic.

### AI-assisted source inspection

After examining the implementation, the important observation was that the `ReactMarkdown` integration did not include `remark-gfm`.

The component imported `ReactMarkdown`, but there was no corresponding GFM plugin import or plugin registration.

The initial investigation therefore pointed toward a missing Markdown parser extension.

![ChatGPT UI showing the investigation of InsightsPage.jsx and the missing GFM import and integration](/images/development-and-debugging-screenshots/spotted-important-issue-in-code-inside-insightspage-jsx-that-is-those-reactmarkdown-element-and-import-for-gfm-misses.png)

This was an important step because the investigation moved from a visible rendering problem to a specific implementation area.

Instead of treating the entire frontend as a possible source of the problem, I could focus on the Markdown rendering pipeline.

### AI-assisted dependency investigation

I also leveraged ChatGPT to investigate whether the required GFM dependency was present in the project.

The following screenshot captures that part of the conversation:

![ChatGPT UI showing the dependency investigation and identification of the missing remark-gfm dependency](/images/development-and-debugging-screenshots/verified-that-gfm-react-dependency-not-present-as-found-main-issue.png)

These two screenshots are ChatGPT conversation evidence. They document the AI-assisted investigation: examining the relevant source implementation and reasoning about the missing dependency and integration.

They are not terminal screenshots.

The terminal verification is documented separately in the following sections.

---

## 4. Understanding the Existing Implementation — A Table Renderer Was Already Present

One important detail emerged from the source inspection.

The project already had a custom table renderer inside its `markdownComponents` configuration.

The implementation was similar to:

```jsx
table: ({ children }) => (
  <div
    className="lwl-table-wrap"
    tabIndex={0}
    role="region"
    aria-label="Table"
  >
    <table>{children}</table>
  </div>
),
```

At first glance, this looked like the table-rendering functionality was already implemented.

However, this revealed an important distinction.

There are two separate responsibilities:

**1. Markdown parsing**

The Markdown parser must recognize the table syntax and produce a table node.

**2. HTML presentation**

The custom React component determines how that recognized table node should be rendered in the interface.

The existing custom renderer handled the second responsibility.

But if the Markdown parser did not recognize the GFM table syntax, the custom table renderer would not receive the expected table node.

In other words:

**Having a custom table renderer does not automatically enable Markdown table syntax.**

This was the key technical direction of the investigation.

This investigation helped narrow the problem to the parser configuration rather than the custom table presentation component.

---

## 5. Using the Terminal — Verifying the Dependency State

After identifying the likely missing integration, I moved to the terminal to verify whether the required dependency was actually installed.

I did not rely only on the source-code observation.

I checked the frontend project's dependency tree.

Command:

```powershell
npm ls remark-gfm
```

The initial result was:

```text
learning-insights-lgc@ C:\Users\Ramalingam\learning-insights-lgc
└── (empty)
```

This confirmed that `remark-gfm` was not installed in the project at that point.

This was useful evidence.

The investigation now had two separate observations:

- Source inspection showed that `remark-gfm` was not imported or registered in `InsightsPage.jsx`.
- Terminal verification showed that the dependency was not installed.

The ChatGPT screenshots in Section 3 document the AI-assisted investigation. The command and output above document the separate terminal verification.

### Why this step mattered

The debugging process involved two different forms of verification:

| Investigation | What it established |
|---|---|
| Source-code inspection | The GFM plugin was not integrated into the ReactMarkdown component. |
| Terminal dependency inspection | The `remark-gfm` package was absent from the frontend dependency tree. |

Both observations pointed toward the same missing functionality, but they answered different questions.

This is an important part of debugging: verify the implementation and the environment separately.

---

## 6. First Attempt — Installing the Dependency

Based on the investigation, I installed the required package.

Command:

```powershell
npm install remark-gfm
```

The package was installed successfully.

I then verified the dependency again:

```powershell
npm ls remark-gfm
```

The dependency tree now showed:

```text
learning-insights-lgc@ C:\Users\Ramalingam\learning-insights-lgc
└── remark-gfm@4.0.1
```

This confirmed that the package was present in the frontend project.

![Terminal screenshot showing installation of remark-gfm](/images/development-and-debugging-screenshots/terminal-screenshot-for-installing-that-gfm-dependency-at-initial-I-thought-it-should-render-after-push-but-it-didn't.png)

At this point, I initially expected the Markdown table rendering issue to be resolved after the dependency change was pushed.

I committed and pushed the dependency changes, including the updates to:

- `package.json`
- `package-lock.json`

The dependency was now part of the project.

However, the actual rendering issue remained unresolved.

### The important realization

Installing a package does not automatically make the application use it.

The package must also be imported and registered in the relevant implementation.

The dependency was available, but the ReactMarkdown rendering pipeline still did not know that it should use the GFM plugin.

This was the difference between:

- **Dependency availability:** The package exists in the project.
- **Implementation integration:** The application actually uses the package.

This was the missing connection.

---

## 7. Second Investigation — Returning to the Rendering Component

Since installing the dependency alone did not resolve the issue, I returned to the actual rendering component.

The investigation remained focused on:

`client/src/pages/InsightsPage.jsx`

I checked the imports and the `ReactMarkdown` element again.

The important question was now:

**Is the installed `remark-gfm` dependency actually imported and registered with ReactMarkdown?**

The answer was no.

The component still needed two implementation changes:

1. Import `remark-gfm`.
2. Register it through the `remarkPlugins` property of `ReactMarkdown`.

This explained why the first dependency installation was insufficient.

The package was installed, but the rendering component had not yet been configured to use it.

The investigation had now identified the exact missing integration point.

---

## 8. Before and After — The Actual Implementation Change

This was the core implementation change that resolved the issue.

### Before — ReactMarkdown without GFM integration

The earlier implementation imported ReactMarkdown:

```jsx
import ReactMarkdown from "react-markdown";
```

The Markdown content was rendered using:

```jsx
<ReactMarkdown components={markdownComponents}>
  {linkifyBareUrls(section)}
</ReactMarkdown>
```

The custom component mapping was present, including the table renderer.

However, no GFM plugin was registered.

As a result, the renderer did not have the required GFM parsing support for Markdown tables.

### After — Importing remark-gfm

I added the plugin import:

```jsx
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
```

### After — Registering the plugin

I updated the ReactMarkdown implementation:

```jsx
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={markdownComponents}
>
  {linkifyBareUrls(section)}
</ReactMarkdown>
```

The important addition was:

```jsx
remarkPlugins={[remarkGfm]}
```

This registered the GFM plugin with the Markdown processing pipeline.

The existing custom component configuration was preserved.

The existing content-processing function was also retained:

```jsx
linkifyBareUrls(section)
```

Therefore, the change was focused.

I did not need to replace the Markdown renderer, rewrite the article content, or remove the existing custom table component.

I connected the missing parsing capability to the existing rendering implementation.

![Screenshot showing remark-gfm being added to the ReactMarkdown element](/images/development-and-debugging-screenshots/added-that-plugin-for-gfm-in-that-react-markdown-element.png)

![Screenshot showing the import and implementation update](/images/development-and-debugging-screenshots/after-findings-imported-the-gfm-means-first-i-thought-installed-and-done-yet-then-not-resolved-i-then-imported-this-screenshot-shows-that.png)

---

## 9. Final Verification — The Table Renders Correctly

After importing and registering `remark-gfm`, I checked the actual rendering result in the browser.

The Markdown table was now recognized and rendered correctly.

The existing custom table renderer could receive the parsed table structure and present it through the existing HTML table implementation.

The result was the expected table layout.

![Final screenshot showing the Markdown table rendering correctly](/images/development-and-debugging-screenshots/finally-the-table-renders-perfect-solution-got.png)

This confirmed that the issue was not caused by the Markdown content itself or by the existing custom table presentation component.

The missing piece was the GFM plugin integration.

The final result demonstrated the complete relationship:

```text
Markdown content
       |
       v
ReactMarkdown
       |
       v
remark-gfm
       |
       v
GFM table syntax is recognized
       |
       v
markdownComponents
       |
       v
Custom table renderer
       |
       v
HTML table displayed in the browser
```

The important point is that the plugin enables parsing, while the existing custom renderer controls presentation.

---

## 10. Complete Debugging Timeline

The investigation involved several small steps. Each step provided evidence for the next one.

| Stage | Action | Finding |
|---|---|---|
| 1 | Checked the production website | Markdown tables were not rendering correctly. |
| 2 | Shared `InsightsPage.jsx` with ChatGPT | The investigation focused on the actual Markdown rendering component. |
| 3 | Leveraged AI for source inspection | Missing GFM integration was identified as a likely cause. |
| 4 | Inspected the existing implementation | A custom table renderer already existed. |
| 5 | Ran `npm ls remark-gfm` | The dependency was not installed. |
| 6 | Installed `remark-gfm` | The dependency became available in the project. |
| 7 | Pushed the dependency changes | The rendering issue was still unresolved. |
| 8 | Revisited the source implementation | The package was not imported or registered. |
| 9 | Imported `remark-gfm` | The rendering component could now reference the plugin. |
| 10 | Added `remarkPlugins={[remarkGfm]}` | GFM parsing was enabled in ReactMarkdown. |
| 11 | Checked the browser | Markdown tables rendered correctly. |

This sequence is important because the first fix attempt addressed dependency availability, while the second addressed actual integration.

---

## 11. How I Leveraged AI During This Debugging Journey

This debugging experience is a practical example of how I approach AI-assisted engineering.

I did not treat AI as a tool that should simply generate a patch and be trusted.

Instead, I leveraged ChatGPT at different stages of the investigation.

### 11.1 Sharing the actual implementation

I provided the relevant `InsightsPage.jsx` source so the investigation could be grounded in the existing project.

This helped avoid generic recommendations that might not fit the actual architecture.

### 11.2 Using AI for code-level reasoning

The source inspection helped identify the missing GFM integration and distinguish the parser's responsibility from the custom renderer's responsibility.

This was more useful than immediately changing unrelated frontend code.

### 11.3 Using terminal commands to verify AI-assisted findings

The investigation did not stop at the AI-generated observation.

I used:

```powershell
npm ls remark-gfm
```

This independently established whether the dependency was installed.

The terminal provided direct evidence about the project's dependency tree.

### 11.4 Returning to AI-assisted investigation after the first attempt failed

The initial package installation did not resolve the rendering problem.

Rather than assuming the package installation was sufficient, I continued investigating the actual implementation.

The distinction between installation and registration became central to the diagnosis.

### 11.5 Applying and verifying the change myself

I made the required import and plugin-registration changes in the frontend component.

Then I checked the browser to confirm the actual output.

The final verification came from the running application, not merely from an AI response claiming that the problem was solved.

### My approach

The workflow can be represented as:

```text
Observed issue
      |
      v
Share actual source with AI
      |
      v
AI-assisted code investigation
      |
      v
Identify likely missing integration
      |
      v
Verify dependency through terminal
      |
      v
Install missing dependency
      |
      v
Recheck actual implementation
      |
      v
Identify missing plugin registration
      |
      v
Apply source-code change
      |
      v
Verify actual browser rendering
```

This is the distinction I wanted to preserve throughout the debugging process:

**AI-assisted reasoning, terminal-based verification, human implementation, and application-level validation.**

AI helped narrow the investigation and explain the implementation gap. The terminal established the dependency state. The source code showed what was actually configured. The browser confirmed the result.

---

## 12. What Changed and What Remained Unchanged

An important part of this fix was keeping the change limited to the actual cause.

### Changes made

- Installed `remark-gfm`.
- Added the `remark-gfm` import in `InsightsPage.jsx`.
- Registered the plugin through `remarkPlugins`.
- Preserved the existing Markdown component mapping.

### Existing implementation preserved

- The `ReactMarkdown` rendering approach.
- The existing `markdownComponents` configuration.
- The custom table renderer.
- The existing `linkifyBareUrls(section)` content-processing call.
- The Markdown article content.
- The broader frontend and backend architecture.

No API-handler modification was required for this particular issue.

The problem was located in the frontend Markdown parsing configuration.

This is why identifying the correct layer mattered. Changing the API or rewriting the Markdown content would not have addressed the missing plugin registration.

---

## 13. Technical Understanding — Why Installation Alone Was Not Enough

This debugging journey reinforced an important distinction in frontend dependency integration.

A package can exist in `node_modules` and appear in the dependency tree without participating in the application's runtime behavior.

For a package to affect a particular rendering pipeline, the implementation must connect it to the relevant component or processing mechanism.

In this case:

| Concept | Responsibility |
|---|---|
| `remark-gfm` | Adds GitHub-Flavored Markdown syntax support. |
| `remarkPlugins` | Registers remark plugins with ReactMarkdown's Markdown processing pipeline. |
| `ReactMarkdown` | Processes Markdown and renders the resulting structure as React elements. |
| `markdownComponents` | Customizes how recognized Markdown elements are presented. |
| Custom table renderer | Wraps and displays the parsed table using the project's existing presentation logic. |

The distinction can be summarized in one sentence:

**A renderer can customize a table only after the Markdown processing pipeline has recognized the content as a table.**

That was the missing connection in my implementation.

---

## 14. Engineering Takeaways

### 1. A visible UI issue does not always originate in the presentation layer

The table looked like a rendering problem, but the underlying issue was related to Markdown parsing configuration.

### 2. Inspect the existing implementation before changing it

The custom table renderer was already present. Replacing it would have been unnecessary.

### 3. Dependency installation and dependency integration are separate steps

Installing a library makes it available to the project. Importing and registering it makes it part of the relevant implementation.

### 4. Verify assumptions with terminal evidence

`npm ls remark-gfm` provided a concrete answer about the installed dependency rather than relying on assumptions.

### 5. An initial fix attempt can reveal an incomplete diagnosis

Installing the package was a necessary step, but it was not the complete fix.

The unresolved behavior showed that another part of the integration was missing.

### 6. Leverage AI for investigation, not unquestioned execution

AI helped inspect the code, identify a likely issue, and reason about the rendering pipeline.

However, I still verified the dependency, inspected the implementation, applied the change, and checked the result.

### 7. Validate the actual application behavior

A successful installation or a seemingly correct code change is not sufficient evidence of a working fix.

The final browser rendering provided the practical confirmation.

---

## 15. Final Understanding

This was a relatively small frontend issue, but the debugging process involved multiple layers of engineering reasoning.

The initial observation was simple: Markdown tables were not rendering.

The investigation revealed that the project already had a custom table renderer, but the Markdown processing pipeline did not have GFM support registered.

I leveraged ChatGPT to inspect the implementation and reason about the missing integration. I used the terminal to verify the dependency state. Installing the package was the first step, but the issue remained because the ReactMarkdown component had not yet been configured to use it.

After importing `remark-gfm` and registering it through `remarkPlugins`, the existing table renderer could receive the recognized table structure and display it correctly.

The most important lesson was not about memorizing a package or a particular ReactMarkdown configuration.

It was about following the evidence across the implementation:

- What was visible in the browser?
- Which source component controlled that behavior?
- What did the code already implement?
- Which dependency was missing?
- Was the dependency actually integrated?
- Did the final application behavior match the expected result?

This is how I want to approach AI-assisted engineering: leverage AI to improve investigation and reasoning, use tools to verify claims, make deliberate implementation decisions, and validate the result through actual system behavior.

**AI assists. Engineering judgment verifies. The engineer takes ownership.**

---

## Author

**Ramalingam Jayavelu**

- Portfolio: [https://linga.engineer](https://linga.engineer)
- GitHub: [https://github.linga.engineer](https://github.linga.engineer)
- LinkedIn: [https://linkedin.linga.engineer](https://linkedin.linga.engineer)
- LeetCode: [https://leetcode.linga.engineer](https://leetcode.linga.engineer)
- Blogs: [https://blogs.linga.engineer](https://blogs.linga.engineer)
- Email: [contact@linga.engineer](mailto:contact@linga.engineer)

*Documented as part of my Learn With Linga engineering and debugging journey.*
