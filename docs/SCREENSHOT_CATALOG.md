# Screenshot Catalog — Current Product UI

This catalog defines the screenshots used to explain the current Learn With Linga interface. Store current product captures in this directory:

```text
docs/assets/screenshots/
```

Use the exact filenames below so the README and UX documentation remain stable.

| Filename | Page / state | What the image should communicate |
|---|---|---|
| `home-page-v2.png` | Home, desktop | Publication identity, hero and editorial visual language. |
| `home-dimension-index-v2.png` | Home, dimension directory | Twelve numbered dimension links and their role as the primary directory. |
| `home-global-search-v2.png` | Home, submitted search | Search results across multiple dimensions, with titles and excerpts. |
| `dimensions-page-v2.png` | Dimensions switcher | Secondary switching interface and current-dimension state. |
| `dimension-overview-v2.png` | Dimension overview | Dimension context and the two intended actions. |
| `insights-list-v2.png` | Insights list | Current-dimension article collection and local search. |
| `insight-reader-v2.png` | Reader | Long-form Markdown, section navigation and article presentation. |
| `startup-splash-v2.png` | Startup splash | Technical editorial startup screen. |
| `home-mobile-v2.png` | Home, mobile | Responsive hierarchy and dimension directory at mobile width. |

## Capture guidance

- Capture from the current v2.0.0 application, not an earlier release.
- Prefer clean browser captures without DevTools or unrelated desktop UI.
- Use a consistent desktop viewport for desktop images.
- Use a practical mobile CSS viewport and record the viewport in the commit or PR description.
- Use realistic content already present in the repository.
- For search screenshots, ensure the visible result labels correspond to real articles.
- Do not fabricate UI states or annotate a screenshot in a way that suggests an unimplemented feature.
- Keep historical screenshots in their existing debugging/evidence locations and label them as historical.

The ZIP supplied for this documentation draft contains an older Home screenshot (`docs/assets/images/home-page-learn-with-linga-v1.png`) but does not contain current v2.0.0 screenshots for the pages listed above. The catalog therefore defines capture targets; it does not claim those files already exist.
