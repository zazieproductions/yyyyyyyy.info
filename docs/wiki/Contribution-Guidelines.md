> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Contribution Guidelines

## Contributor promise

Contributions should preserve the identity of the artwork while improving correctness, maintainability, performance, accessibility, or documentation.

## What to work on

Good first contributions:

- Fix documented broken asset paths.
- Add missing `alt` text where appropriate.
- Document deployment assumptions.
- Add lightweight validation scripts.
- Improve wiki accuracy.
- Reduce accidental third-party/script risk.

Advanced contributions:

- Asset manifest and CI checks.
- Visual regression testing.
- CSS extraction with screenshot parity.
- Host redirects/headers.
- Security hardening with staged CSP.

## Pull request expectations

Every PR should include:

- Summary of intent.
- Files changed and why.
- Screenshots for visual changes.
- Testing performed.
- Any known trade-offs.
- Documentation updates when behavior changes.

## PR template suggestion

```markdown
## Summary

## Visual impact
- [ ] No visual change
- [ ] Visual change; screenshots attached

## Testing
- [ ] Served locally with a static server
- [ ] Checked browser console
- [ ] Checked network requests / 404s
- [ ] Verified changed links

## Security/privacy
- [ ] No new third-party domains
- [ ] New third-party domains documented
- [ ] No secrets committed

## Documentation
- [ ] Wiki/docs updated if architecture/process changed
```

## Code style and content style

- Keep UTF-8 intact.
- Avoid whole-file formatting churn.
- Use descriptive comments only where they clarify non-obvious intent.
- Do not remove eccentric visual/text elements merely because they look unusual.
- Prefer reversible changes.

## Review standards

Maintainers should review for:

1. Visual fidelity.
2. Asset and route completeness.
3. Security/privacy impact.
4. Long-term maintainability.
5. Documentation alignment.

## Issue reporting

A high-quality bug report includes:

- Browser and OS.
- URL tested.
- Expected vs actual behavior.
- Screenshot/video.
- Console and network errors.
- Whether extensions/ad blockers were enabled.

## Governance assumptions

Until formal governance exists:

- Repository maintainers are final approvers for artistic direction.
- Security-sensitive changes require explicit maintainer approval.
- Large rewrites should start with an issue or architecture decision.
- Wiki changes should be welcomed when they improve factual accuracy.

## Contributor onboarding path

1. Read [[Overview]].
2. Run [[Setup]].
3. Make a tiny documentation or validation improvement.
4. Follow [[Development Workflow|Development-Workflow]].
5. Validate with [[Testing]].
6. Ask for review with screenshots or diagnostics.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
