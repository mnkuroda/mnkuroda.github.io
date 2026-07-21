# mnkuroda.github.io

Personal portfolio site — plain HTML, CSS, and JavaScript. No build step.

## Pages

- **index.html** — Hero, projects, skills, experience, contact
- **work.html** — UI showcase with interactive CMT, WRTool, and CMS demos

## Local preview

Open `index.html` in a browser, or run a simple server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

## Deploy to GitHub Pages

1. Push this repo to `github.com/mnkuroda/mnkuroda.github.io`
2. In GitHub → Settings → Pages, set source to **Deploy from branch**
3. Branch: `main`, folder: `/ (root)`
4. Site will be live at `https://mnkuroda.github.io`

## Customize

| What | Where |
|------|-------|
| Name, bio, experience | `index.html` |
| Contact links (email, LinkedIn) | `index.html` → `#contact` |
| Resume PDF | Add `assets/resume.pdf` |
| Screenshots | Add PNGs to `assets/images/` (see filenames in `work.html`) |
| Project write-ups | `index.html` → `#projects` |

### Screenshot filenames

Drop these into `assets/images/` and they'll auto-load on the work page:

- `cmt-dashboard.png`
- `cmt-workflow.png`
- `wrtool-home.png`
- `wrtool-student.png`
- `ppg-builder.png`
- `ppg-pdf-preview.png`

## Structure

```
├── index.html
├── work.html
├── css/
│   ├── styles.css
│   └── showcase.css
├── js/
│   ├── main.js
│   └── showcase.js
└── assets/
    ├── images/
    └── resume.pdf   (optional)
```
