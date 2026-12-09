# 📜 PolicyTrace — University Policy Consistency & Supersession Demo (`BuildPolicyTraceApp`)

<!--
🏛️ OFFICIAL COURSE & PROJECT IDENTIFICATION:
Course & Section: MANACQ 413 — IS Strategy Management & Acquisition (BSIS 4C)
System Title: PolicyTrace — Fictional University Policy Consistency, Supersession & Source-Cited Q&A Demo
Proponent / Lead Developer: John Tyrone Pagunsan Coronel ([@TheUnshackled1](https://github.com/TheUnshackled1))
Instructor / Collaborator: Prof. Jose Leo G. Redoblo ([@ZeroJuantoo](https://github.com/ZeroJuantoo))
System Status: 100% Working React 19 + TypeScript + Vite 8 Web Application (7/7 Programmatic Module Checks Passing)
-->

### 🖥️ Web Application Output Preview

| 01. Administrative Dashboard | 02. Policy Repository | 03. Deterministic Consistency Checks | 04. Supersession Tracking |
| :---: | :---: | :---: | :---: |
| ![Dashboard](documents/screenshots/01_dashboard.png) | ![Policy Repository](documents/screenshots/02_policy_repository.png) | ![Consistency Checks](documents/screenshots/03_consistency_checks.png) | ![Supersession Tracking](documents/screenshots/04_supersession_tracking.png) |

| 05. Source-Cited Q&A | 06. Human Review Decisions | 07. Audit & Analytics (CSV Export) | 08. Programmatic Module Testing |
| :---: | :---: | :---: | :---: |
| ![Source-Cited Q&A](documents/screenshots/05_source_cited_qa.png) | ![Human Review](documents/screenshots/06_human_review.png) | ![Audit & Analytics](documents/screenshots/07_audit_analytics.png) | ![Module Testing](documents/screenshots/08_module_testing.png) |

> **An academic Proof-of-Concept (POC) web application built with React 19, TypeScript 5.7, Vite 8, and Tailwind CSS v4. Designed to demonstrate deterministic university policy repository management, cross-document rule conflict detection, human-in-the-loop supersession tracking, source-cited rule Q&A, audit event logging with CSV export, and built-in programmatic module verification.**

🌐 **Local Portal:** [http://localhost:8443/#Dashboard](http://localhost:8443/#Dashboard)

📄 **Quick File Links:**
[![OAS Evidence PDF](https://img.shields.io/badge/📄_OAS_Evidence_PDF-OAS.pdf-15803d?style=flat-square)](documents/OAS.pdf)
[![OAS Evidence DOCX](https://img.shields.io/badge/📝_OAS_Evidence_DOCX-OAS.docx-2563eb?style=flat-square)](documents/OAS.docx)
[![Main Application UI](https://img.shields.io/badge/⚛️_App_UI-App.tsx-0891b2?style=flat-square)](src/App.tsx)
[![Deterministic Engine](https://img.shields.io/badge/🧠_Rule_Engine_%26_Tests-logic.ts-059669?style=flat-square)](src/logic.ts)
[![React Entrypoint](https://img.shields.io/badge/🚀_Entrypoint-main.tsx-6366f1?style=flat-square)](src/main.tsx)
[![Global Styles](https://img.shields.io/badge/🎨_Tailwind_v4-index.css-0284c7?style=flat-square)](src/index.css)
[![Vite Config](https://img.shields.io/badge/⚡_Vite_Config-vite.config.ts-8b5cf6?style=flat-square)](vite.config.ts)
[![TypeScript Config](https://img.shields.io/badge/📘_TypeScript-tsconfig.json-2563eb?style=flat-square)](tsconfig.json)
[![Package Manifest](https://img.shields.io/badge/📦_Manifest-package.json-d97706?style=flat-square)](package.json)
[![Contributing Guidelines](https://img.shields.io/badge/🤝_Contributing-CONTRIBUTING.md-9333ea?style=flat-square)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/📜_Code_of_Conduct-CODE__OF__CONDUCT.md-0d9488?style=flat-square)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/🔒_Security_Policy-SECURITY.md-dc2626?style=flat-square)](SECURITY.md)
[![MIT License](https://img.shields.io/badge/⚖_License-LICENSE-16a34a?style=flat-square)](LICENSE)

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7_Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-10.34-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![oxfmt](https://img.shields.io/badge/Formatter-oxfmt-f59e0b)](package.json)
[![Module Tests](https://img.shields.io/badge/Module_Checks-7%2F7_Passing-16a34a)](src/logic.ts)
[![License](https://img.shields.io/badge/License-MIT-22c55e?logo=opensourceinitiative&logoColor=white)](LICENSE)

---

## 📋 Table of Contents

### 📌 System Overview & Core Guides
- 🔍 [Overview](#-overview)
- 🎯 [Objectives](#-objectives)
- ✨ [Core Features](#-core-features)
- 🏗️ [System Architecture](#-system-architecture)
- 🖥️ [Web Application Output Preview](#-web-application-output-preview)
- 🛠️ [Tech Stack](#-tech-stack)
- 🚀 [Setup & Installation](#-setup--installation)
- 🔗 [Hash Routes & Module Reference](#-hash-routes--module-reference)
- 🛡️ [Configuration & Academic Disclaimers](#-configuration--academic-disclaimers)
- 📁 [Project Structure](#-project-structure)
- 🧑💻 [About](#-about)
- 📄 [License](#-license)

### 📄 Submission, Source & Governance Files
- 📄 [DOST GitHub Evidence PDF (`documents/OAS.pdf`)](documents/OAS.pdf)
- 📝 [DOST GitHub Evidence Word Template (`documents/OAS.docx`)](documents/OAS.docx)
- 📸 [Web Application Output Screenshots (`documents/screenshots/`)](documents/screenshots/)
- ⚛️ [Main Multi-Module React UI (`src/App.tsx`)](src/App.tsx)
- 🧠 [Policy Rule Engine, Seed Data & Test Suite (`src/logic.ts`)](src/logic.ts)
- 🚀 [React DOM Entrypoint (`src/main.tsx`)](src/main.tsx)
- 🎨 [Tailwind CSS v4 Global Styles (`src/index.css`)](src/index.css)
- ⚡ [Vite 8 & Figma Make Configuration (`vite.config.ts`)](vite.config.ts)
- 📘 [TypeScript Strict Compiler Options (`tsconfig.json`)](tsconfig.json)
- 📦 [Dependencies & Scripts (`package.json`)](package.json)
- 🛠️ [Toolchain Pinning (`.mise.toml`)](.mise.toml)
- 🤝 [Developer Contribution Guidelines (`CONTRIBUTING.md`)](CONTRIBUTING.md)
- 📜 [Contributor Code of Conduct (`CODE_OF_CONDUCT.md`)](CODE_OF_CONDUCT.md)
- 🛡️ [Security Policy & Demonstration Boundaries (`SECURITY.md`)](SECURITY.md)
- ⚖️ [MIT License File (`LICENSE`)](LICENSE)

---

## 🔍 Overview

University policy handbooks frequently accumulate overlapping revisions across academic terms—for example, when a newer attendance memorandum (`85%` minimum attendance) is drafted without formally retiring an older policy (`80%` minimum attendance). **PolicyTrace (`BuildPolicyTraceApp`)** demonstrates a deterministic, human-governed workflow for tracking policy records, surfacing numerical rule discrepancies, recording administrator supersession decisions, and answering policy questions strictly with source citations.

The application provides four core workflows across **8 interactive views**:

1. **Structured Policy Repository & CRUD Management** — Stores 5 baseline fictional academic policies (`DOC-ATT-22`, `DOC-ATT-26`, `DOC-SCH-24`, `DOC-ENR-25`, `DOC-ACD-23`) with live search by identifier, title, or category, detailed inspection panels, and validated add/edit modals.
2. **Deterministic Consistency Checking & Supersession Tracking** — Groups non-superseded policies by normalized `ruleKey` and `scope` (`findConflicts`) to flag numerical discrepancies (such as `80%` vs `85%` `minimum_attendance`) and renders chronological replacement relationships on an interactive timeline.
3. **Conflict-Aware Source-Cited Q&A** — Uses deterministic keyword topic matching (`answerQuestion`) over Attendance, Scholarship, and Enrollment policies—explicitly returning **`REVIEW NEEDED`** with both conflicting citations until an administrator resolves the discrepancy, and **`DEMO SOURCE MATCH`** citing the verified active policy afterward.
4. **Human-in-the-Loop Review, Audit Trail & Self-Contained Module Testing** — Simulates role-based review controls (`Administrator`, `Reviewer`, `Student Viewer`), logs every mutation, query, and role change to an exportable CSV audit trail (`policytrace-audit-log.csv`), and provides 7 built-in programmatic verification checks (`runTests()`).

---

## 🎯 Objectives

| Goal | Description |
|---|---|
| 📚 **Centralize Policy Records** | Maintain structured policy identifiers, effective dates, scopes, rule key/value pairs, and replacement links in one repository. |
| 🔍 **Detect Rule Discrepancies** | Deterministically compare active policies sharing the same `ruleKey` and `scope` to surface conflicting numerical thresholds. |
| ⏳ **Track Supersession History** | Visualize proposed `supersedes` relationships and chronological policy lifecycles (`Active`, `Pending Review`, `Demo Verified Active`, `Demo Superseded`). |
| 💬 **Cite Verified Sources Only** | Prevent unverified answers in Q&A by flagging unresolved conflicts (`REVIEW NEEDED`) instead of guessing which rule applies. |
| 🧑⚖️ **Enforce Human Review** | Require an `Administrator` decision (`Confirm Supersession`, `Needs Further Verification`, or `Dismiss Flag`) before retiring an older policy. |
| 📊 **Audit & Verify Behavior** | Record timestamped audit events with CSV export and validate core logic with 7 one-click programmatic tests. |

---

## ✨ Core Features

### 📊 Dashboard (`#Dashboard`)
- **6 Live KPI Cards** — Displays `Total Policies`, `Active Policies`, `Pending Reviews`, `Open Discrepancies`, `Superseded`, and `Audit Events`.
- **Discrepancy Alert Banner** — Surfaces unresolved attendance conflicts (`DOC-ATT-22` 80% vs `DOC-ATT-26` 85%) with a direct shortcut to **Human Review**.
- **Policy Records Overview** — Summarizes all repository records with status badges and quick navigation to **Policy Repository**.

### 🗂️ Policy Repository (`#Policy%20Repository`)
- **Real-Time Search** — Filters policies across `title`, `id`, and `category` via `searchPolicies()`.
- **Detailed Record Inspector** — Displays category, scope, effective date, status, structured rule (`ruleKey = ruleValue`), supersession target, and summary.
- **Validated Add/Edit Modal** — Enforces required fields, rejects duplicate document IDs, and validates paired `ruleKey` / `ruleValue` entries via `validatePolicy()`.

### ⚠️ Consistency Checks (`#Consistency%20Checks`) & Supersession Tracking (`#Supersession%20Tracking`)
- **Deterministic Conflict Scanner** — Compares non-superseded policies grouped by `ruleKey` + `scope` and highlights competing rule values side-by-side.
- **Replacement Relationship Banner** — Shows `DOC-ATT-26 → replaces → DOC-ATT-22` status (`Pending replacement`, `Administrator-confirmed`, or `Flag dismissed`).
- **Chronological Policy Timeline** — Renders all policies in ascending `effective` date order with color-coded status markers.

### 💬 Source-Cited Q&A (`#Source-Cited%20Q%26A`) & Human Review (`#Human%20Review`)
- **One-Click Topic Prompts & Search Form** — Supports suggested Attendance, Scholarship, and Enrollment queries or free-text keyword matching (`answerQuestion()`).
- **Pre-Review vs. Post-Review Behavior** — Returns `REVIEW NEEDED` citing both `DOC-ATT-22` and `DOC-ATT-26` before confirmation, and switches to `DEMO SOURCE MATCH` citing `DOC-ATT-26` (`85%`) after confirmation.
- **Simulated Role Controls** — Restricts review decision buttons (`Confirm Supersession`, `Needs Further Verification`, `Dismiss Flag`) to the `Administrator` UI role.

### 📋 Audit & Analytics (`#Audit%20%26%20Analytics`) & Module Testing (`#Module%20Testing`)
- **Topic Distribution Bars** — Visualizes policy counts grouped by category.
- **Timestamped Audit History & CSV Export** — Logs every policy edit, consistency check, Q&A query, review decision, role change, and data reset, with properly escaped CSV download (`toCsv()`).
- **7 Programmatic Module Checks** — Executes `runTests()` directly in the browser to verify seed integrity, search, duplicate rejection, conflict detection, Q&A citations, and supersession state transitions, plus a safe reset modal.

---

## 🏗️ System Architecture

### Policy Consistency & Source-Cited Q&A Data Flow

```mermaid
flowchart LR
    A["Fictional Seed Policies<br/>(DOC-ATT-22..DOC-ACD-23)"] --> B["localStorage State<br/>(policytrace.demo.v1)"]
    B --> C["Deterministic Rule Engine<br/>(src/logic.ts)"]
    C -->|"findConflicts()"| D["Consistency Checks &<br/>Dashboard Alert Banner"]
    C -->|"answerQuestion()"| E["Source-Cited Q&A<br/>(REVIEW NEEDED / DEMO SOURCE MATCH)"]
    D --> F["Human Review<br/>(Administrator Decision)"]
    F -->|"applyDecision()"| B
    B -->|"toCsv()"| G["Audit & Analytics<br/>(policytrace-audit-log.csv)"]
```

### Discrepancy Review & Supersession State Lifecycle

```mermaid
stateDiagram-v2
    [*] --> PendingReview: Initial Seed (DOC-ATT-22 = 80% vs DOC-ATT-26 = 85%)
    PendingReview --> NeedsFurtherVerification: Administrator clicks "Needs Further Verification"
    NeedsFurtherVerification --> ConfirmedSupersession: Confirm Supersession
    PendingReview --> ConfirmedSupersession: Administrator clicks "Confirm Supersession"
    PendingReview --> FlagDismissed: Administrator clicks "Dismiss Flag"
    ConfirmedSupersession --> [*]: DOC-ATT-22 = Demo Superseded, DOC-ATT-26 = Demo Verified Active
    PendingReview --> PendingReview: Reset Demonstration Data (Module Testing)
    ConfirmedSupersession --> PendingReview: Reset Demonstration Data (Module Testing)
    FlagDismissed --> PendingReview: Reset Demonstration Data (Module Testing)
```

---

## 🛠️ Tech Stack

| Layer / Feature | Technology & Tools | Description |
|---|---|---|
| **UI Framework** | React `19.0` & React DOM `19.0` | Component-based single-page application (`src/App.tsx`) with 8 hash-routed modules |
| **Language** | TypeScript `5.7` (`strict: true`) | Fully typed domain models (`Policy`, `ReviewStatus`, `AuditEvent`, `Conflict`, `Answer`, `TestResult`) |
| **Build Tooling** | Vite `8.1` & `@vitejs/plugin-react` `6.0` | Fast HMR dev server (port `8443`), production bundler, and Figma Make dev/preview plugins |
| **Styling** | Tailwind CSS `v4.0` (`@tailwindcss/vite`) | Zero-config Tailwind v4 CSS utilities imported in `src/index.css` |
| **Rule & Test Engine** | Pure TypeScript (`src/logic.ts`) | Deterministic conflict detection, validation, keyword Q&A, CSV serialization, and 7 unit checks |
| **Persistence** | Browser `localStorage` (`policytrace.demo.v1`) | Client-side state persistence with one-click reset back to the 5 baseline fictional records |
| **Code Formatting** | `oxfmt` `0.76` | Fast workspace formatting via `pnpm format` |
| **Toolchain Management** | Node.js `22` & `pnpm` `10.34.3` | Pinned in `.mise.toml` with lockfile-backed dependency resolution (`pnpm-lock.yaml`) |

---

## 🚀 Setup & Installation

> Step-by-step guide for setting up and running **PolicyTrace (`BuildPolicyTraceApp`)** locally on Windows, macOS, or Linux.

### ✅ Prerequisites

| Tool | Version | Notes |
|---|---|---|
| **Node.js** | `22.x` | Pinned in [`.mise.toml`](.mise.toml) |
| **pnpm** | `10.34.3` | Pinned in [`.mise.toml`](.mise.toml) |
| **Git** | Any | [git-scm.com](https://git-scm.com/) |

---

### 1. Clone the Repository

```powershell
git clone https://github.com/TheUnshackled1/BuildPolicyTraceApp.git
cd BuildPolicyTraceApp
```

---

### 2. Install Dependencies

```powershell
pnpm install
```

---

### 3. Start the Development Server

```powershell
pnpm dev
```

Vite serves the app on `http://localhost:8443` (or the configured `$PORT`).

---

### 4. Type-Check, Format & Build for Production

```powershell
# TypeScript type-check
pnpm exec tsc --noEmit

# Format source files with oxfmt
pnpm format

# Build production bundle into dist/
pnpm build

# Preview the production build locally
pnpm preview
```

---

### 5. Run the Built-In Programmatic Tests

1. Open the app in your browser and navigate to **Module Testing** (`#Module%20Testing`).
2. Click **Run All Checks** to execute `runTests()` (`src/logic.ts`).
3. Confirm all **7 of 7 checks pass**:
   - Repository holds five unique fictional records
   - Search matches title, identifier, and category
   - Duplicate document identifiers are rejected
   - 80% vs 85% attendance discrepancy is detected
   - Q&A before review shows `REVIEW NEEDED` with both citations
   - Confirming supersession updates policy statuses
   - Q&A after review shows `DEMO SOURCE MATCH` citing `DOC-ATT-26`

---

## 🔗 Hash Routes & Module Reference

| Module | Hash Route | Primary Logic / Functions | Description |
|---|---|---|---|
| **Dashboard** | `#Dashboard` | `findConflicts()` | Executive KPI summary cards, pending discrepancy alert, and policy table |
| **Policy Repository** | `#Policy%20Repository` | `searchPolicies()`, `validatePolicy()` | Searchable policy catalog, record inspector, and add/edit policy modal |
| **Consistency Checks** | `#Consistency%20Checks` | `findConflicts()`, `groupCount()` | Deterministic comparison of non-superseded rules grouped by `ruleKey` and `scope` |
| **Supersession Tracking** | `#Supersession%20Tracking` | `supersedes` relation & `effective` sort | Replacement relationship cards and chronological policy history timeline |
| **Source-Cited Q&A** | `#Source-Cited%20Q%26A` | `answerQuestion()` | Keyword topic matching returning `REVIEW NEEDED`, `DEMO SOURCE MATCH`, or no-match |
| **Human Review** | `#Human%20Review` | `applyDecision()` | Simulated role switcher and administrator supersession/verification/dismiss controls |
| **Audit & Analytics** | `#Audit%20%26%20Analytics` | `toCsv()` | Category distribution bars, timestamped audit log table, and CSV export |
| **Module Testing** | `#Module%20Testing` | `runTests()` | 7 built-in programmatic checks and demonstration data reset confirmation |

---

## 🛡️ Configuration & Academic Disclaimers

| Aspect | Behavior | Notes |
|---|---|---|
| **Academic Demonstration Notice** | Fictional policies only | Defined by `DISCLAIMER` in `src/logic.ts`; does not represent real university policies. |
| **AI / Rule Engine** | Deterministic TypeScript rules | No external LLM APIs or keys are used; Q&A and conflict checks run locally in-browser. |
| **Role Switcher** | UI simulation only | Selecting `Administrator`, `Reviewer`, or `Student Viewer` demonstrates UI gating, not real authentication. |
| **Storage Key** | `localStorage['policytrace.demo.v1']` | Persists edits, review decisions, and audit events locally in the browser. |
| **Search Indexing** | `noindex, nofollow` (`robots.txt`) | Configured in `.figma/make/site.json` and `vite.config.ts` so the demo is not search-indexed. |

---

## 📁 Project Structure

```text
📦 BuildPolicyTraceApp/
├── 📂 .figma/                     🎨 Figma Make & Code Layers configuration
│   ├── 📂 make/                   ⚙️ Dev, build, deploy & site metadata (site.json)
│   └── 📖 README.md               📘 Figma Make environment notes
├── 📂 documents/                  📑 Submission Evidence & Preview Screenshots
│   ├── 📂 screenshots/            🖥️ Web Application Output Screenshots (1440×900)
│   │   ├── 📸 01_dashboard.png
│   │   ├── 📸 02_policy_repository.png
│   │   ├── 📸 03_consistency_checks.png
│   │   ├── 📸 04_supersession_tracking.png
│   │   ├── 📸 05_source_cited_qa.png
│   │   ├── 📸 06_human_review.png
│   │   ├── 📸 07_audit_analytics.png
│   │   └── 📸 08_module_testing.png
│   ├── 📝 OAS.docx                # Official CHMSU letterhead DOST GitHub Evidence source
│   └── 📕 OAS.pdf                 # Compiled DOST GitHub Evidence PDF (with git status proof)
├── 📂 public/                     🌐 Static public assets
│   └── 🖼️ favicon.png             # Application favicon
├── 📂 src/                        ⚛️ React 19 + TypeScript application source
│   ├── ⚛️ App.tsx                 # 8-module UI shell, views, modals & localStorage state
│   ├── 🧠 logic.ts                # Fictional seed records, conflict engine, Q&A, CSV & 7 tests
│   ├── 🚀 main.tsx                # React DOM root mount
│   ├── 🎨 index.css               # Tailwind CSS v4 import (@import 'tailwindcss')
│   └── 📘 vite-env.d.ts           # Vite client type declarations
├── 🛠️ .mise.toml                  # Node.js 22 & pnpm 10.34.3 toolchain versions
├── 🙈 .gitignore                  # Git ignore rules (node_modules, dist, .env*, logs)
├── 🤖 AGENTS.md                   # Workspace architecture & Tailwind CSS v4 guidelines
├── 🌐 index.html                  # Vite HTML entry shell
├── 📦 package.json                # Dependencies and dev/build/preview/format scripts
├── 🔒 pnpm-lock.yaml              # Reproducible pnpm dependency lockfile
├── 📘 tsconfig.json               # Strict TypeScript compiler configuration
├── ⚡ vite.config.ts              # Vite 8 + React + Tailwind v4 + Figma Make plugins
├── 🤝 CONTRIBUTING.md             # Developer contribution guidelines & PR workflow
├── 📜 CODE_OF_CONDUCT.md          # Contributor Covenant Code of Conduct (v2.1)
├── 🛡️ SECURITY.md                 # Security policy & demonstration boundary disclosures
├── 📄 LICENSE                     # MIT License
└── 📄 README.md                   # Project documentation
```

---

## 🧑💻 About

### The Project

**PolicyTrace (`BuildPolicyTraceApp`)** was created as an interactive Proof-of-Concept (POC) for **MANACQ 413 — IS Strategy Management & Acquisition** to demonstrate how university policy teams can detect conflicting rules, govern document supersession with human-in-the-loop review, maintain an exportable audit trail, and prevent unverified policy answers through deterministic source citations.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.

```text
MIT License

Copyright (c) 2026 John Tyrone Pagunsan Coronel (TheUnshackled1) — https://github.com/TheUnshackled1

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
