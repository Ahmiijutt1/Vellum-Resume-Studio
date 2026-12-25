<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=1f2a44&height=220&section=header&text=Vellum%20Resume%20Studio&fontColor=ffffff&fontSize=48&animation=fadeIn&fontAlignY=38" alt="Vellum Resume Studio" width="100%">

<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=600&size=22&duration=3000&pause=1200&color=C9A96E&center=true&vCenter=true&width=600&lines=Private.+Offline-capable.+Professional.;17+built-in+templates;Export+to+PDF%2C+Word+or+plain+text" alt="Private and offline-capable, with 17 templates and PDF, Word or text export">

**A private resume and CV builder that runs entirely in your browser.**<br>
No account, no paywall, no watermark.

[![Live app](https://img.shields.io/badge/Live_app-Open_Vellum-c9a96e?style=for-the-badge&labelColor=1f2a44)](https://ahmiijutt1.github.io/Vellum-Resume-Studio/)

![Templates](https://img.shields.io/badge/templates-17-1f2a44)
![Offline](https://img.shields.io/badge/works-offline-1f2a44)
![Export](https://img.shields.io/badge/export-PDF_%7C_DOCX_%7C_TXT-1f2a44)

[Features](#-features) · [How it works](#-how-it-works) · [Quick start](#-quick-start) · [Privacy](#-privacy-and-your-data) · [ATS](#-ats-compatibility) · [Run locally](#-run-locally)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### ✍️ Write

- Guided builder or free-form editor
- Live preview
- Import from DOCX, text-based PDF, TXT, Markdown or pasted text
- Custom sections

</td>
<td width="50%" valign="top">

### 🎨 Design

- 17 built-in templates
- Customize, export and import templates
- US Letter or A4
- Adjustable margins, density and one-page fit

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔍 Improve

- Resume health checks
- Job description keyword matching
- LinkedIn workspace
- [Optional AI assistant](#ai-assistant-optional)

</td>
<td width="50%" valign="top">

### 🗂️ Organize

- Multiple resumes and saved versions
- Master profile
- Job application tracker
- Backups and automatic snapshots

</td>
</tr>
</table>

**Export** to PDF through your browser’s print dialog, to Word (`.docx`) or to plain text.

## 🧭 How it works

```mermaid
flowchart LR
    A([Write or import]) --> B([Choose a template]) --> C([Check and refine]) --> D([Export])
```

## 🚀 Quick start

1. Open the [live app](https://ahmiijutt1.github.io/Vellum-Resume-Studio/).
2. Build a new CV, import an existing one, or try the sample.
3. Choose a template and paper size.
4. Select **Print / save PDF**.
5. Export a backup.

## 🔒 Privacy and your data

Vellum has no accounts or server of its own. Your data is saved in your browser, using `localStorage` and IndexedDB.

> **Important:** Clearing your browser's site data erases your resumes. Export backups regularly.

### AI assistant (optional)

The AI assistant can rewrite summaries and bullet points, tailor content to a job description, draft cover letters and review your resume.

It requires your own Anthropic API key, an internet connection and your consent. When you use it, your request, which can include your resume text, is sent directly from your browser to Anthropic. The key is kept for the current tab session unless you choose to remember it on your device.

Everything else works without it.

## 🎯 ATS compatibility

For applicant tracking systems, use **ATS Plain** or another single-column template and turn the photo off. PDFs contain real text rather than a picture of the page.

No template can guarantee that a particular ATS will read it correctly. If an employer asks for a Word file, use the `.docx` export.

## 💻 Run locally

There is no build step and nothing to install. You need Git and any static file server; this example uses Python.

```bash
git clone https://github.com/Ahmiijutt1/Vellum-Resume-Studio.git
cd Vellum-Resume-Studio
python -m http.server 8080
```

Then open <http://localhost:8080>.

## 📁 Project structure

| File | Purpose |
| --- | --- |
| `index.html` | The whole application: markup, styles and logic |
| `sw.js` | Service worker for offline use |
| `manifest.json` | Settings for installing Vellum as an app |
| `icon-192.png`, `icon-512.png` | App icons |

## 🤝 Contributing

1. Fork the repository.
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit your changes.
4. Push the branch and open a pull request, with screenshots for visual changes.

## 👤 Author

**Ahmad Abbas** ([@Ahmiijutt1](https://github.com/Ahmiijutt1))

<img src="https://capsule-render.vercel.app/api?type=waving&color=1f2a44&height=120&section=footer" alt="" width="100%">
