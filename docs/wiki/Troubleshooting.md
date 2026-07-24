> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Troubleshooting

## Triage flow

```mermaid
flowchart TD
  symptom[Observe symptom] --> console[Check browser console]
  symptom --> network[Check Network panel]
  network --> status{404/403/5xx?}
  status -->|404| asset[Verify asset path and deployment artifact]
  status -->|403| policy[Check host permissions/CSP]
  status -->|5xx| host[Check static host incident/config]
  console --> js{JS error?}
  js -->|yes| script[Inspect inline and third-party scripts]
  js -->|no| visual[Compare screenshots and CSS]
```

## Common issues

### Page loads but looks broken

Likely causes:

- Missing `images/*` or `css/layout.css`.
- Incorrect relative path due to hosting under a subdirectory.
- CSS syntax break in inline `<style>`.
- Browser incompatibility with filters/transforms.

Actions:

1. Open DevTools Network tab.
2. Filter by `404`.
3. Confirm paths exist in the deployed artifact.
4. Compare local static server behavior with production.

### Local script 404 for `js/adsbygoogle.js`

Observed repository state includes `adsbygoogle.js` at root while HTML references `js/adsbygoogle.js`.

Resolution options:

- Move/copy the file to `js/adsbygoogle.js` if local vendoring is intended.
- Update the HTML reference if root path is intentional.
- Remove the local script tag if third-party loading is not intended.

Any choice should be reviewed against [[Security]].

### `/l/*` links return 404

The page references local absolute routes. Decide whether each route should be:

- a static page/file,
- a redirect,
- or an intentional dead end.

Document the decision in [[Configuration]] and [[Deployment]].

### Unicode filename causes command failures

Use quoting, tab completion, or scripted discovery:

```bash
python3 - <<'CHECK'
from pathlib import Path
for p in Path('.').glob('*.html'):
    print(p)
CHECK
```

Avoid shell globs in destructive commands until you have printed what they match.

### External scripts fail to load

Potential causes:

- Network blocking/ad blockers.
- CSP or host header changes.
- Third-party endpoint changes.
- Incorrect script URL.

The core page should still render without optional third-party scripts. If it does not, reduce coupling.

### Blank page

Checklist:

1. Confirm `index.html` is served, not a directory listing or host error page.
2. Check response MIME type: should be `text/html; charset=utf-8`.
3. Inspect first console error.
4. Temporarily disable third-party scripts using DevTools request blocking.
5. Validate HTML around recent edits.

## Diagnostic commands

List referenced paths:

```bash
python3 - <<'CHECK'
from pathlib import Path
import re
for html in Path('.').glob('*.html'):
    print('\n' + str(html))
    for ref in sorted(set(re.findall(r"(?:href|src)=[\"']([^\"']+)", html.read_text(encoding='utf-8', errors='replace')))):
        print(ref)
CHECK
```

Serve and inspect headers:

```bash
python3 -m http.server 8080
curl -I http://localhost:8080/
```

## Escalation notes

When opening an issue, include:

- URL and browser/version.
- Screenshot or screen recording.
- Console errors.
- Network 404/blocked requests.
- Last known good commit/deployment.
- Whether ad blockers/privacy extensions were enabled.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
