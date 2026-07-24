> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Development Workflow

## Principles

- Preserve the site's intentional visual language.
- Make small, reviewable changes.
- Treat broken asset references as release risks unless explicitly accepted.
- Keep generated/minified third-party artifacts out of normal edits unless the task is dependency review.
- Update this wiki when changing architecture, deployment, or contribution flow.

## Standard change flow

```mermaid
flowchart LR
  issue[Issue or task] --> branch[Create working branch]
  branch --> edit[Edit HTML/CSS/assets]
  edit --> local[Run local static server]
  local --> validate[Run tests/checks]
  validate --> review[Open PR with screenshots]
  review --> deploy[Merge/deploy]
```

## Recommended workflow

```bash
git status --short
python3 -m http.server 8080
# edit in small increments
# inspect browser and console
git diff -- index.html
git status --short
```

For the Unicode-named HTML file, use tab completion or Python/Node file enumeration rather than hand-typing the path.

## Diff hygiene

Large static HTML files can produce noisy diffs. To keep reviews effective:

- Prefer targeted replacements over formatter-wide rewrites.
- Do not auto-format entire generated HTML unless the PR is explicitly a formatting migration.
- Separate content changes from mechanical refactors.
- Include before/after screenshots for visual changes.
- Note any intentional new 404s, third-party requests, or route changes.

## Commit and PR checklist

Before opening a PR:

- [ ] `index.html` loads locally through a static server.
- [ ] Browser console is checked.
- [ ] Network panel is checked for unexpected 404s.
- [ ] External links changed in the PR are manually verified.
- [ ] Visual screenshots are attached for layout/art changes.
- [ ] Security-sensitive changes are reviewed against [[Security]].
- [ ] Wiki/source docs are updated if architecture or process changed.

## Editing conventions

| Concern | Convention |
|---|---|
| Encoding | UTF-8 only |
| Paths | Quote shell paths; use relative paths for static assets |
| CSS classes | Preserve generated `.img-sNN` / `.txt-sNN` meaning unless refactoring intentionally |
| JavaScript | Keep first-party JS small, isolated, and dependency-free |
| Assets | Use descriptive filenames where possible; avoid unbounded binary growth |
| Third-party code | Document source/version/license; avoid casual vendoring |

## Safe refactoring sequence

When improving structure without changing visuals:

1. Capture baseline screenshots.
2. Add automated reference checks.
3. Move one class family or asset group at a time.
4. Compare screenshots after each step.
5. Keep a rollback path by committing logical checkpoints.

## Review rubric

A good review answers:

- Does the page still render the intended experience?
- Are all required paths deployable?
- Did this introduce network calls or privacy implications?
- Did this alter the canonical entry point?
- Does the change make future maintenance easier or at least not harder?

See [[Contribution Guidelines|Contribution-Guidelines]] for contributor-facing expectations.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
