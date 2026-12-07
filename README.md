# Dzaka Muhammad — Personal Portfolio Website

> **Turning Ideas Into Intelligent Impact.**  
> *Building Ideas. Connecting People. Creating Impact.*

A responsive, editorial personal portfolio website for **Dzaka Muhammad** — Global Business student at President University, entrepreneur, AI & technology advocate, and public speaker.

---

## Project Structure

```text
dzaka-portfolio/
├── index.html             # Main 8-section editorial layout
├── styles.css             # Styling, responsive rules & print layout
├── app.js                 # Dynamic rendering, scroll mobility & inquiry forms
├── server.js              # Optional lightweight local preview server
├── data/
│   └── portfolio.js       # Centralized content, links, and image slot config
└── public/
    ├── cv/
    │   └── Dzaka-Muhammad-CV.pdf   # (Add your CV PDF here)
    └── images/
        ├── profile/       # Hero & About portraits
        ├── experience/    # Experience & organization photos
        ├── projects/      # D-BOOST, Pharmasis & MATA JALAN visuals
        ├── speaking/      # Keynote, moderation & radio photos
        ├── leadership/    # Abang None & PUFA photos
        ├── recognition/   # Basketball & award photos
        └── talent/        # 8 Visual Career / Commercial Talent frames
```

---

## Adding Your Photos & CV

1. **Images:** Drop your image files into `public/images/...` using the filenames configured in `data/portfolio.js` (or update the `src` / `filename` fields in `data/portfolio.js` to match your filenames).
2. **CV PDF:** Place your resume PDF at `public/cv/Dzaka-Muhammad-CV.pdf` to enable direct downloads from the **Download My CV** buttons.
3. **Contact Links:** All email, LinkedIn, Instagram, and project links are managed in `data/portfolio.js`.

---

## Local Preview

Open `index.html` directly in your browser, or run the local preview server:

```powershell
node server.js
```

Then visit `http://localhost:4173`.

---

## Publishing Updates

```powershell
git add .
git commit -m "Update portfolio"
git push
```
