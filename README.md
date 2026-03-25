# Adela Solorio Portfolio

A clean, modern personal portfolio website that displays your pinned GitHub projects using the GitHub API.

## Files

- `index.html` - structure and content
- `styles.css` - design and responsive styling
- `script.js` - loads pinned repositories from GitHub API

## How to run locally (macOS)

1. Open Terminal in this folder.
2. Start a local server:

```bash
python3 -m http.server 5500
```

3. Open your browser at:

http://localhost:5500

## Customize

- Update project list in `script.js` inside `pinnedRepos`.
- Update email link in `index.html` (currently placeholder).
- Edit About and Hero text in `index.html`.
