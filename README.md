<a name="readme-top"></a>

<!-- Brand Header: Vellum Editorial Identity + Animated Typing Banner -->
<div align="center">
  <br/>
  <h1>✒️ Vellum Resume Studio</h1>
  <p><strong>An Architectural, Privacy-First CV &amp; Resume Engineering Studio for Modern Professionals</strong></p>

  <!-- Animated Typing Subtitle -->
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3000&pause=1000&color=c9a96e&center=true&vCenter=true&width=900&lines=Precision+Split-Pane+Resume+Authoring+With+Real-Time+DOM+Preview;ATS-Compliant+Semantic+Structure+%26+Calibrated+Editorial+Typography;100%25+Client-Side+Data+Sovereignty+%E2%80%94+Zero+Cloud+Uploads+or+Tracking;Print-Isolated+@media+print+Pipeline+for+Pixel-Accurate+PDF+Export" alt="Vellum Resume Studio Capabilities" />
  <br/><br/>

  <!-- Primary Launch CTA -->
  <a href="https://ahmiijutt1.github.io/Vellum-Resume-Studio/" target="_blank">
    <img src="https://img.shields.io/badge/🌐_LAUNCH_LIVE_STUDIO-ahmiijutt1.github.io%2FVellum--Resume--Studio-1e293b?style=for-the-badge&labelColor=c9a96e" alt="Launch Vellum Resume Studio" />
  </a>
</div>

<br/>

<!-- Repository & Deployment Telemetry Badges -->
<div align="center">
  <img src="https://img.shields.io/github/deployments/Ahmiijutt1/Vellum-Resume-Studio/github-pages?label=GitHub%20Pages&logo=github&style=for-the-badge&color=1e293b&labelColor=0f172a" alt="GitHub Pages Deployment" />
  <img src="https://img.shields.io/github/repo-size/Ahmiijutt1/Vellum-Resume-Studio?style=for-the-badge&color=334155&labelColor=0f172a" alt="Repository Size" />
  <img src="https://img.shields.io/github/languages/top/Ahmiijutt1/Vellum-Resume-Studio?style=for-the-badge&color=c9a96e&labelColor=0f172a" alt="Primary Language" />
  <img src="https://img.shields.io/github/last-commit/Ahmiijutt1/Vellum-Resume-Studio?style=for-the-badge&color=1e293b&labelColor=0f172a" alt="Last Commit" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Local--First-0f172a?style=for-the-badge&labelColor=c9a96e" alt="100% Local-First" />
</div>

<br/>

<!-- Section Quick-Jump Navigation -->
<div align="center">
  <a href="#-executive-summary">Executive Summary</a> •
  <a href="#-core-engineering-pillars">Engineering Pillars</a> •
  <a href="#-functional-modules">Modules</a> •
  <a href="#-ats--print-engine-specifications">ATS &amp; Print Engine</a> •
  <a href="#-system-architecture--data-flow">Architecture</a> •
  <a href="#-design-system--typography">Design System</a> •
  <a href="#-local-development">Local Setup</a> •
  <a href="#-roadmap">Roadmap</a>
</div>

---

## 📖 Executive Summary

**Vellum Resume Studio** is a zero-latency, browser-native document engineering environment purpose-built for authoring, structuring, and exporting executive-grade resumes and CVs. Named after fine archival vellum stationery, the studio strips away the friction of conventional resume builders—eliminating mandatory account registrations, recurring paywalls, watermarked exports, and third-party telemetry.

Engineered on a **strictly local-first architecture**, Vellum treats your career history, contact credentials, and academic records as sensitive personal data that belong exclusively on your own machine. Every keystroke updates a calibrated live document canvas in real time and persists directly to local browser storage.

---

## 🏛️ Core Engineering Pillars

| Pillar | Architectural Guarantee | User Impact |
| :--- | :--- | :--- |
| **🔒 Absolute Data Sovereignty** | Zero backend APIs, zero external databases, and zero analytics scripts. | Sensitive personal details (phone numbers, addresses, employment history) never leave your device. |
| **⚡ Sub-Millisecond Reactivity** | Pure vanilla DOM state synchronization without virtual-DOM diffing overhead. | Instantaneous live preview updates as you type or reorder sections. |
| **📄 ATS-First Document Semantics** | Clean single-column/structured reading order with selectable vector text output. | Ensures automated Applicant Tracking Systems (Workday, Greenhouse, Lever) parse every field accurately. |
| **🖨️ Print-Isolated PDF Pipeline** | Dedicated `@media print` rulesets calibrated to physical A4 / US Letter dimensions. | Exports crisp, multi-page or single-page PDFs with zero editor chrome, scrollbars, or clipping. |

---

## ⚡ Functional Modules

### 1. Structured Section Authoring Engine
- **Header & Contact Metadata:** Full name, professional title/headline, location, email, phone, LinkedIn, GitHub, and portfolio links with smart delimiter formatting.
- **Executive Summary:** Concise positioning statement editor with real-time line-wrap feedback to maintain balanced visual density.
- **Professional Experience:** Dynamic entry manager supporting role titles, organizations, date ranges, locations, and achievement-oriented bullet points.
- **Academic Credentials & Certifications:** Structured entries for degrees, institutions, CGPA/honors, graduation timelines, and technical certifications.
- **Technical Skills & Projects:** Categorized skill matrices and project showcases linking live deployments or repositories.

### 2. Live Split-Pane Document Canvas
- **Side-by-Side Workspace:** Decouples structured data entry (left pane) from visual document rendering (right pane).
- **Calibrated Paper Scaling:** Simulates exact physical page proportions, margins, and typographic line heights during editing so there are zero surprises upon export.

### 3. Persistent Session Management
- **Automatic Local Hydration:** Every state mutation is serialized immediately to browser storage (`localStorage`), safeguarding drafts across accidental tab closures or browser restarts.
- **One-Click Reset / Clear:** Clean state sanitization controls when starting a fresh resume from scratch.

---

## 🖨️ ATS & Print Engine Specifications

Many web-based resume generators export flattened canvas images (`<canvas>` to PNG/PDF), which render text completely unreadable to automated recruiting software. **Vellum Resume Studio** avoids this pitfall by engineering native vector HTML/CSS print layouts:

- **100% Selectable Vector Text:** Generated PDFs preserve true text nodes, selectable links, and searchable keywords.
- **Print Media Isolation (`@media print`):** Automatically hides navigation bars, input panels, buttons, and background shadows during print execution.
- **Page-Break Hygiene:** Applies `break-inside: avoid` rules on individual experience blocks and section headers to prevent orphaned headings across page boundaries.

---

## 🏗️ System Architecture & Data Flow

Vellum Resume Studio follows a self-contained **Client-Side Reactive State Architecture** with zero external runtime dependencies:

```text
Vellum-Resume-Studio/
├── index.html          # Split-pane studio shell, form controls & semantic resume canvas
├── README.md           # Technical documentation & architectural overview
└── assets/             # Editorial stylesheets, @media print rules & state persistence logic
