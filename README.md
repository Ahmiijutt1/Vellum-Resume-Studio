<p align="center"><img src="docs/banner.svg" alt="Vellum: your resume, built with you. Private and offline." width="100%"></p>

<p align="center">
<img src="https://img.shields.io/badge/version-1.0.0-0F5C63" alt="Version 1.0.0">
<img src="https://img.shields.io/badge/works-offline-F2A93B" alt="Works offline">
<img src="https://img.shields.io/badge/build_step-none-0F5C63" alt="No build step">
<img src="https://img.shields.io/badge/PWA-installable-F2A93B" alt="Installable PWA">
</p>

<p align="center"><b>A private resume studio that runs entirely in your browser.</b><br>No account. No server. No framework.</p>

![The Vellum editor beside a live resume preview](docs/screenshot.png)

## ✨ What you can do

| | |
|---|---|
| 🧭 **Get started easily** | Sliding welcome, quick tour and step-by-step guided build |
| 🖱️ **Edit by clicking** | Click any part of the resume to edit it |
| 🎨 **Choose a look** | 17 templates you can customize, with one-page auto-fit |
| 📥 **Bring your old CV** | Import Word, text-based PDF or plain text, then review it |
| 📤 **Export** | PDF (through print), Word and plain text |
| 🔍 **Check your work** | Rule-based CV analysis and job-description matching |
| 💼 **Track applications** | Statuses, follow-up dates and CSV export |
| 🛟 **Stay safe** | Versions, snapshots and full backup and restore |

## 🚀 Run it

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

**GitHub Pages:** push these files, then go to **Settings → Pages → Deploy from a branch** and pick `main` and `/ (root)`.

**Install it:** use the install icon in Chrome or Edge, or **Share → Add to Home Screen** in Safari on iOS. After the first load it works offline.

## 🔒 Privacy

Your data is stored in your browser. Clearing site data erases it, so export a backup regularly. The optional AI assistant is the one feature that goes online: it uses your own Anthropic API key and sends text to Anthropic.

## 🛠️ For developers

Everything lives in `index.html`; `sw.js` handles offline use. The Content Security Policy pins the script by hash, so after **any JavaScript change** update the `sha256-…` value or the app will not start:

```bash
python3 -c "import re,hashlib,base64;s=open('index.html',encoding='utf-8',newline='').read();print(base64.b64encode(hashlib.sha256(re.search(r'<script>(.*?)</script>',s,re.S)[1].encode()).digest()).decode())"
```

For a release, bump the version in both `index.html` and `sw.js`.
