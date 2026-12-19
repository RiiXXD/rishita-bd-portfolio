# Rishita! — A little world of code

An editable, standalone React portfolio based on the latest horizontal-scroll redesign: original colorful doodles, a retro computer interface, layered parallax, and clickable interactive windows. It does not require ChatGPT Sites or a backend to run.

## 1. Run it on your computer

Use **Node.js 22 LTS or newer** (Node 20.19+ also works). VS Code is a good editor.

1. Extract this ZIP.
2. Open the `rishita-portfolio-react` folder in VS Code (the folder containing `package.json`).
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm ci
   npm run dev
   ```

5. Open the localhost URL printed by Vite (usually http://localhost:5173). Save a source file and the browser updates automatically.

If the terminal cannot find `node` or `npm`, install Node.js from https://nodejs.org/ and reopen VS Code. If the port is busy, Vite will display another one. Do not double-click `index.html`; run the development server.

## 2. Project map

```text
rishita-portfolio-react/
├── design-assets/              # Original high-resolution PNG illustrations
│   ├── computer-original.png
│   └── stickers-original.png
├── public/
│   ├── art/                    # Optimized drawings used by the website
│   │   ├── computer.webp
│   │   ├── notebook.webp
│   │   ├── floppy.webp
│   │   ├── wires.webp
│   │   └── letter.webp
│   └── files/                  # Add your actual resume here (optional)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Journey.jsx
│   │   ├── Scenes.jsx
│   │   ├── Artwork.jsx
│   │   ├── ExperienceDialog.jsx
│   │   └── Spark.jsx
│   ├── config/
│   │   ├── portfolio.js        # START HERE: profile, artwork, work, skills
│   │   └── motion.js          # GSAP movement settings
│   ├── hooks/
│   │   ├── useScrollJourney.js
│   │   └── usePortrait.js
│   ├── styles/
│   │   ├── base.css           # Colors, typography, layouts, media queries
│   │   └── interactive.css    # Hotspots, portraits, popup windows
│   ├── utils/
│   │   ├── assets.js
│   │   └── download.js
│   ├── App.jsx                # Composes the app and manages shared state
│   └── main.jsx               # Mounts React
├── tests/
│   └── config.test.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 3. Personalize your portfolio

### Change your name, introduction, work, skills and metrics

Open `src/config/portfolio.js`. The About text, career stats, project areas, skill categories, education, certifications and story pages all live there. Review the supplied professional details before sharing publicly.

The LinkedIn button currently leads to a search for Rishita's profile. Replace `PROFILE.linkedinUrl` with your actual LinkedIn profile URL.

### Replace any hand-drawn illustration

Draw on your tablet, export a transparent PNG or WebP, then copy it to `public/art/`. PNG, WebP, SVG and JPG all work. WebP usually gives smaller downloads.

Example: put `cat.png` into `public/art/`, then edit:

```js
export const ARTWORK = {
  computer: 'art/cat.png',
  notebook: 'art/notebook.webp',
  floppy: 'art/floppy.webp',
  wires: 'art/wires.webp',
  letter: 'art/letter.webp',
};
```

The illustration changes both in the scene and inside the mini desktop. The original click action remains. Change its label and destination in `Hero.jsx` or `Scenes.jsx` if the new object represents something different. The computer's animated screen text is an HTML overlay; edit/remove `monitor-copy` in Hero and its CSS if your replacement does not have a computer screen.

The `design-assets/` folder contains the original AI-generated illustrations at full resolution; those source files are not shipped to the website. The five optimized assets under `public/art/` are used by the app.

### Add your permanent portrait

1. Export your picture as a transparent PNG or WebP cutout for the best scrapbook effect. A regular photo also works, but its background will remain.
2. Put it in `public/art/portrait.png`.
3. Set the following in `PROFILE` inside `src/config/portfolio.js`:

   ```js
   portraitPath: 'art/portrait.png',
   ```

The About scene automatically becomes a black-and-white animated collage, with oversized pink text and the notebook still clickable. The collage layout lives in `Artwork.jsx`; styling and keyframes are in `interactive.css`.

To experiment first without changing code, click the notebook or open **My story** from the computer and choose a photo. The preview is saved only in your current browser. Removing the preview restores the configured permanent portrait (if you set one). A local preview is not uploaded or published for other visitors.

### Add your resume

Put your PDF in `public/files/Rishita_Resume.pdf`. Set:

```js
resumePath: 'files/Rishita_Resume.pdf',
```

Until a PDF is configured, the Download profile button creates a text profile from the config.

## 4. Make it move

**Animation stack:** GSAP, ScrollTrigger and CSS.

| Where                                                         | Edit this                       |
| ------------------------------------------------------------- | ------------------------------- |
| Main parallax strength                                        | `src/config/motion.js`          |
| Horizontal scrolling, pinning and scroll-driven camera motion | `src/hooks/useScrollJourney.js` |
| Entrance animations and cursor tracking                       | `src/hooks/useScrollJourney.js` |
| Doodle hover/press effects                                    | `src/styles/interactive.css`    |
| Portrait reveal, float and popup animations                   | `src/styles/interactive.css`    |
| Main theme, fonts and responsive sizing                       | `src/styles/base.css`           |

The vertical page scroll controls the horizontal pinned track. Each scene uses three independent parallax layers: `.parallax-back`, `.parallax-art`, and `.parallax-fore`. The bottom navigation moves directly to chapters. The motion toggle and system reduced-motion preference give a regular vertical layout.

To change actual scene structure or add more chapters, update `Scenes.jsx`, `Journey.jsx`, the chapter list in `portfolio.js`, and chapter navigation destinations. The shipped design has four horizontal chapters; the skills connection diagram is arranged for three categories.

## 5. Clickable artwork

- **Computer:** retro desktop with four interactive shortcuts.
- **Notebook:** paginated career story and browser-only portrait preview.
- **Floppy disk:** selectable work archive.
- **Cables:** interactive skill map.
- **Envelope:** contact note editor with copy-to-clipboard, LinkedIn link and profile download.

All are regular React buttons with keyboard focus and accessible labels. The windows use the native dialog element, including Escape-to-close and modal focus handling. The contact note is a draft only; nothing is automatically sent.

## 6. Build and checks

```bash
npm test              # Validate profile data and illustration paths
npm run format        # Format editable source files
npm run format:check  # Verify formatting
npm run build         # Create the production dist/ folder
npm run preview       # Preview the production build on localhost
```

You can deploy the generated `dist/` folder on a static host; choose `npm run build` as the build command. The Vite base is relative for subdirectory hosting. No server, account, API key, database, or ChatGPT Sites dependency is required. For production, update the LinkedIn URL, review your profile details and replace the optional resume/photo before sharing.

**For mobile:** open the dev server on your phone over the same trusted Wi-Fi by running `npm run dev -- --host 0.0.0.0` and opening Vite's Network URL. Test on your own phone before publishing.

## 7. Packages

- React 19 + React DOM
- Vite 6 with React Fast Refresh
- GSAP + ScrollTrigger
- Prettier for consistent formatting
- Node.js built-in test runner

The lockfile is included so `npm ci` installs the tested dependency versions. `node_modules` and `dist` are intentionally excluded from the ZIP; both regenerate locally.
