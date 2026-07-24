> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Security

## Security posture

The repository is a static site, so classic server-side vulnerabilities are limited. The main risks are client-side supply chain, third-party script execution, privacy leakage, content injection through future edits, and deployment misconfiguration.

## Threat model

```mermaid
flowchart LR
  attacker[Attacker] --> pr[Malicious PR]
  attacker --> third[Compromised third-party script]
  attacker --> host[Host/CDN misconfig]
  pr --> visitor[Visitor browser]
  third --> visitor
  host --> visitor
  repo[Repository] --> visitor
```

## Risk register

| Risk | Impact | Control |
|---|---|---|
| Unreviewed third-party JavaScript | Arbitrary code in visitor browser | Provenance review, minimal scripts, CSP planning |
| Vendored minified script drift | Unknown code changes hidden in large diffs | Avoid casual edits; compare upstream hash/version |
| Missing security headers | Increased browser attack surface | Configure host/CDN headers where possible |
| Inline script/style CSP complexity | Harder strict CSP adoption | Gradually isolate first-party scripts/styles |
| External links to hostile pages | Visitor phishing/malware risk | Manual link review; HTTPS only |
| Secrets committed accidentally | Credential compromise | Secret scanning; never store tokens in repo |
| Unicode/path tooling mistakes | Accidental destructive changes | Quote paths; review `git diff` |

## Third-party script policy

Before adding or updating a third-party script, document:

- Provider and purpose.
- Exact URL or source package.
- Ownership/account identifier if applicable.
- Data collected or transmitted.
- Whether it is required for core functionality.
- Rollback/removal plan.

Third-party scripts SHOULD be optional for rendering the core artwork.

## Content Security Policy strategy

A strict CSP will require refactoring because the site currently uses inline style/script and third-party resources. A staged approach:

1. Inventory all scripts, styles, images, media, and frames.
2. Move first-party inline JS to a local file if maintainable.
3. Move stable CSS to `css/layout.css` where safe.
4. Add a report-only CSP.
5. Review reports and tighten.
6. Enforce CSP.

Illustrative report-only header, not drop-in production policy:

```text
Content-Security-Policy-Report-Only: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; connect-src 'self' https:; object-src 'none'; base-uri 'self'; report-uri /csp-report
```

Only enforce after testing current third-party behavior.

## Recommended baseline headers

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: SAMEORIGIN
```

`X-Frame-Options` may conflict with intentional embedding. If embedding is desired, use CSP `frame-ancestors` instead and document the policy.

## Dependency/provenance handling

- Keep original third-party URLs and version notes when vendoring.
- Prefer not to edit minified vendor code manually.
- If replacing vendor code, capture source, license, and checksum in the PR.
- Use `git diff --word-diff` cautiously on minified files; a checksum comparison may be more meaningful.

## Privacy considerations

If analytics or ads are enabled:

- Disclose data collection where legally required.
- Avoid collecting more data than needed.
- Confirm cookie/consent requirements for target jurisdictions.
- Test behavior with ad blockers and tracking protection.

## Secure contribution checklist

- [ ] No secrets, tokens, private keys, or credentials are committed.
- [ ] New external domains are justified.
- [ ] New scripts are reviewed for provenance.
- [ ] Links use HTTPS unless there is a documented reason not to.
- [ ] Host headers are reviewed for production deploys.
- [ ] Security-relevant decisions are captured in [[Architecture Decisions|Architecture-Decisions]].

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
