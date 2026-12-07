# Deveyn Hainey's portfolio

This static portfolio runs directly from `docs/` on GitHub Pages. It includes the Fidget playground, a project carousel, a skills constellation, and linked case studies.

## Repository structure

| Path | Purpose |
| --- | --- |
| `docs/index.html` | Site entry point and shared page shell |
| `docs/js/` | Native JavaScript modules for startup, configuration, and routing |
| `docs/js/data/` | Profile, projects, case studies, and skills |
| `docs/js/ui/` and `docs/js/engine/` | View rendering, interactions, and animation |
| `docs/styles.css` | Stylesheet manifest, loaded by the entry point |
| `docs/styles/` | Theme tokens, layout, components, views, case studies, skills, and responsive rules, in cascade order |
| `docs/assets/` | Photos, screenshots, videos, and archive images |
| `scripts/verify.mjs` | Pre-publication checks |

## Local preview

From the repository root, run the following command and open <http://localhost:8000>.

```sh
python3 -m http.server 8000 --directory docs
```

## Verification

Run the verifier with Node.js 22.12 or newer. It checks JavaScript syntax, CSS imports and braces, media references, case study links, and published text. Missing references and copy or privacy violations fail the check. Unused media produce warnings.

```sh
node scripts/verify.mjs
```
