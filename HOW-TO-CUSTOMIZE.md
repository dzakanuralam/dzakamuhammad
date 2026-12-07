# How to Customize & Add Photos to Your Portfolio

Your portfolio website is located in `dzaka-portfolio/` and works both directly in any browser (`index.html`) and on any static host (GitHub Pages, Vercel, Netlify).

## Option 1: Use Studio Mode (Easiest — Live in Browser)
1. Open `index.html` in your browser.
2. Click **Studio Mode** in the top-right navigation bar.
3. **Add Activity Photos:** Drag and drop photos directly onto any Career, Venture, Organization, or Education card (or click **+ Add Photos**). You can also hover over the Portrait card in the hero to upload your profile picture.
4. **Add New Roles, Organizations, or Skills:** Click **+ Add Entry / Skill** in the Studio bar.
5. **Make Changes Permanent:** Click **Export portfolio.js** and replace `data/portfolio.js` with the downloaded file.

## Option 2: Edit Files Directly
1. Drop your image files into `assets/photos/` (for example `assets/photos/kahf-ibl-2026.jpg`).
2. Open `data/portfolio.js` in any text editor.
3. Add photo entries inside the corresponding item's `photos` array:
   ```js
   photos: [
     { src: "assets/photos/kahf-ibl-2026.jpg", caption: "On-site at IBL Final 2026 with Kahf" }
   ]
   ```
4. To add a profile photo, set:
   ```js
   profilePhoto: "assets/photos/profile.jpg"
   ```
5. To add new roles, ventures, organizations, or skills later, copy an existing entry in `data/portfolio.js` and edit its fields.
