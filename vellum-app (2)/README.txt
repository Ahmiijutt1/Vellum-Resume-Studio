VELLUM — install as an app
1. Put this whole folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages...) or run it locally:
     python3 -m http.server 8080      then open http://localhost:8080/
2. Open it in Chrome/Edge (Install icon in the address bar, or the "Install app" button in the footer) or Safari on iOS (Share > Add to Home Screen).
3. After the first load it works fully offline. Only the AI tab needs internet and your own Anthropic API key.
index.html alone also works offline when opened as a file; installing needs the other files and http(s).
