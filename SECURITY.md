# Security Policy

## 📌 Supported Versions

| Version / Branch | Supported | Status |
|---|---|---|
| `1.0.x` (`main`) | ✅ Yes | Active Proof-of-Concept (POC) release |
| `< 1.0.0` | ❌ No | Unsupported |

---

## ⚠️ Academic Demonstration Scope & Boundaries

**PolicyTrace (`BuildPolicyTraceApp`)** is an academic Proof-of-Concept (POC) frontend demonstration application. Contributors and reviewers should note the following architectural boundaries:

- **Fictional Seed Data Only**: All 5 baseline policy documents (`DOC-ATT-22`, `DOC-ATT-26`, `DOC-SCH-24`, `DOC-ENR-25`, `DOC-ACD-23`) in `src/logic.ts` are fictional academic records. Do **not** store real personally identifiable information (PII), student IDs, or confidential institutional policies in this repository.
- **Client-Side Persistence (`localStorage`)**: Demonstration state is stored locally in the user's browser under the key `policytrace.demo.v1`. There is no backend database or server-side session store.
- **UI-Simulated Role Switcher**: The header role selector (`Administrator`, `Reviewer`, `Student Viewer`) is a client-side UI simulation for demonstrating human-in-the-loop review permissions and does **not** constitute production authentication or server-enforced authorization.
- **Deterministic Rule Engine**: The **Source-Cited Q&A** and **Consistency Checks** modules use deterministic keyword and `ruleKey`/`scope` matching (`src/logic.ts`) rather than external LLM calls or API keys.

---

## 🚨 Reporting a Vulnerability

If you discover a security issue (such as an XSS vector in policy rendering, CSV formula injection in audit exports, or an unsafe dependency):

1. **Do not** open a public GitHub issue with exploit details.
2. Report it privately via GitHub **Security Advisories** or email **jtcoronel.chmsu@gmail.com** with:
   - A clear description of the vulnerability and affected file(s) (e.g., `src/App.tsx`, `src/logic.ts`, `vite.config.ts`)
   - Steps to reproduce or a minimal proof of concept
   - Any suggested remediation
3. You can expect an initial acknowledgment within **48 hours** and a resolution plan or patch update as soon as verified.

---

## 🛡️ Secure Development Guidelines

- **XSS Prevention**: Rely on React's default JSX escaping; never introduce `dangerouslySetInnerHTML` for user-entered policy titles, summaries, or Q&A queries.
- **CSV Export Safety**: Keep proper quoting/escaping in `toCsv()` (`src/logic.ts`) when exporting audit logs to `policytrace-audit-log.csv`.
- **No Secrets in Client Code**: Never commit `.env` files, tokens, or API credentials to the repository.
