# Vaishnavi Belde — Portfolio

A personal portfolio website for an AI Engineer, built with **React 18** and **Vite 5**.
No backend, no API keys, no external services beyond Google Fonts. Deploys as a static site.

---

## Contents

- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Change your profile information](#change-your-profile-information)
- [Add a new project](#add-a-new-project)
- [Change your photo](#change-your-photo)
- [Update your resume](#update-your-resume)
- [Modify the design and styling](#modify-the-design-and-styling)
- [Put the project on GitHub](#put-the-project-on-github)
- [Deploy with Vercel](#deploy-with-vercel)
- [Update the live website](#update-the-live-website)

---

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer (which includes `npm`).

```bash
npm ci
npm run dev
```

Vite prints a local address — usually `http://localhost:5173`. Open it in a browser.
Edits to any file under `src/` appear immediately without a reload.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Produces the production site in `dist/` |
| `npm run preview` | Serves the built `dist/` folder so you can check it before deploying |

---

## Project structure

```
portfolio/
├── public/
│   ├── favicon.svg                 # Browser tab icon
│   ├── images/
│   │   └── vaishnavi-belde.jpg     # Hero portrait
│   └── VaishnaviBelde-Resume.pdf   # The downloadable resume
├── src/
│   ├── components/                 # Reusable building blocks
│   │   ├── Architecture.jsx        # Project workflow / pipeline diagram
│   │   ├── Aura.jsx                # Background gradient wash
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx              # Sticky nav + mobile menu + scroll spy
│   │   ├── Reveal.jsx              # Fade-in-on-scroll wrapper
│   │   ├── RichText.jsx            # Renders **bold** inside content strings
│   │   ├── Section.jsx             # Standard section band (eyebrow + title + lede)
│   │   └── Tag.jsx                 # Skill/tech pills (Tag and TagRow)
│   ├── data/
│   │   └── profile.js              # ⭐ ALL WEBSITE CONTENT LIVES HERE
│   ├── sections/                   # One file per page section
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Certifications.jsx
│   │   ├── Resume.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   └── global.css              # Design tokens + every style rule
│   ├── App.jsx                     # Section order
│   └── main.jsx                    # React entry point
├── index.html                      # Page shell, <title>, meta tags, font links
├── package.json                    # Dependencies and scripts
├── package-lock.json               # Exact dependency versions — commit this
├── vite.config.js                  # Build config
├── vercel.json                     # Vercel deployment settings
├── .gitignore                      # Keeps node_modules, dist and secrets out of git
└── README.md
```

`node_modules/` and `dist/` are generated — they are in `.gitignore` and should never be
committed. Everything else in the list above belongs in the repository.

The important idea: **content and presentation are separate.** You almost never need to touch a
component. `src/data/profile.js` holds every word on the page; `src/styles/global.css` holds every
colour and spacing value.

---

## Change your profile information

Open `src/data/profile.js`. It exports a handful of plain JavaScript objects:

| Export | Controls |
| --- | --- |
| `profile` | Name, role line, photo, headline, intro, hero tags, Technical snapshot panel, availability |
| `contact` | Email, phone, LinkedIn, GitHub |
| `resume` | Resume file path, heading, blurb |
| `about` | About heading, lede, and the about cards |
| `experience` | The timeline entries |
| `projects` | The project cards |
| `skillGroups` | The six skill categories |
| `certifications` | The three headline certifications |
| `additionalCertifications` | The compact list underneath them |
| `publication` | The research publication card |
| `education` | The education card |
| `navItems` | Navigation links and their anchors |

For example, to change the headline:

```js
headline: {
  before: 'I build ',
  highlight: 'AI agents',       // this phrase is set in lavender
  after: ' that hold up in production.',
},
```

Keep the `snapshot` array to about five rows — it is a summary panel, not a second resume.

Each entry in `experience[].bullets` is an object with a short `label` (the scannable
left-hand column) and `text`. Anything in `**double asterisks**` renders bold:

```js
{
  label: 'Multi-agent orchestration',
  text: 'Reduced manual analysis effort by **25%**.',
}
```

Also update your name in the page title and social preview inside `index.html`.

---

## Add a new project

Append an object to the `projects` array in `src/data/profile.js`:

```js
{
  id: 'my-new-project',             // must be unique — used for the expand panel id
  title: 'My New Project',
  featured: false,                  // true = large card with the diagram shown up front
  tagline: 'Machine learning · Flask',
  summary: 'One or two sentences shown on the collapsed card.',
  problem: 'The business problem this solves.',
  approach: [
    'First thing you did.',
    'Second thing you did.',
  ],
  // Rendered as the pipeline diagram: a row on desktop, a stack on narrow screens.
  architecture: [
    { layer: 'Input', name: 'Uploaded file' },
    { layer: 'Process', name: 'Your pipeline' },
    { layer: 'Serve', name: 'FastAPI' },
  ],
  stack: ['Python', 'FastAPI'],
  links: [
    { label: 'GitHub repository', url: 'https://github.com/...', primary: true },
    { label: 'Live demo', url: 'https://...', primary: false },
  ],
},
```

Every field except `id`, `title` and `summary` is optional — leave out `links`, `architecture`
or `problem` and those blocks simply do not render.

A `featured: true` project shows its architecture diagram on the card itself; the others keep
theirs inside the "Technical breakdown" panel and appear under an "Also built" heading.

To remove a project, delete its object. To reorder, move it in the array.

---

## Change your photo

The hero portrait is `public/images/vaishnavi-belde.jpg`. Replace that file to change the photo —
keep the same name and nothing else needs editing. If you use a different filename, update
`profile.photo` in `src/data/profile.js`:

```js
photo: 'images/my-new-photo.jpg',   // relative to public/, no leading slash
```

**Crop it before you drop it in.** The hero shows the portrait small, in a 4:5 rounded rectangle,
so the file itself should already be a tight face-and-shoulders crop at a 4:5 ratio (the one in the
repo is 440 × 550). Any image editor will do it; if you prefer the command line and have Python
with [Pillow](https://pillow.readthedocs.io/) installed:

```bash
python -c "from PIL import Image; im=Image.open('original.jpg'); im.crop((LEFT,TOP,RIGHT,BOTTOM)).resize((440,550)).save('public/images/my-new-photo.jpg', quality=90)"
```

Keep `RIGHT - LEFT` equal to `(BOTTOM - TOP) * 0.8` so the crop box is 4:5 and nothing is squashed.

If you drop in a photo that is not pre-cropped, add an `object-position` to `.avatar` in
`src/styles/global.css` to shift what the frame shows — the second value is the vertical anchor,
so a smaller percentage shows more of the top:

```css
object-position: 50% 18%;
```

The size, corner radius and border are all on the same `.avatar` rule. Set `photo: null` in
`profile.js` to drop the portrait entirely; the name and role line then sit on their own.

---

## Update your resume

1. Put your new PDF in the `public/` folder.
2. If the filename changed, update `resume.file` in `src/data/profile.js`:

```js
export const resume = {
  file: '/My-New-Resume.pdf',   // path is relative to public/
  ...
};
```

Keeping the same filename means you only have to replace the file.

---

## Modify the design and styling

Everything visual is driven by CSS custom properties at the top of `src/styles/global.css`:

```css
:root {
  --navy-900: #050819;        /* page background */
  --ink: #edeafb;             /* primary text */
  --ink-dim: #a7a3cc;         /* secondary text */
  --lavender: #c7b8ff;        /* accent text, tags */
  --violet: #7c5cfc;          /* primary buttons, timeline */
  --mint: #6fe3c3;            /* "available" dot, featured pill */
  --glass: rgba(255,255,255,.045);   /* card fill */
  --edge: rgba(199,184,255,.16);     /* card border */
  --font-display: 'Sora', ...;
  --font-body: 'Inter', ...;
  --font-mono: 'JetBrains Mono', ...;
  --maxw: 1120px;             /* content width */
}
```

Change a token and it propagates everywhere. Some common adjustments:

- **Different accent colour** — change `--violet` and `--violet-soft`.
- **Lighter background** — change `--navy-900`, and raise `--ink-dim` contrast to match.
- **Different fonts** — change the three `--font-*` tokens *and* the Google Fonts `<link>` in
  `index.html` so the new families actually load.
- **Wider or narrower page** — change `--maxw`.
- **Calmer background** — lower the `opacity` on `.aura i`, or delete `<Aura />` from `App.jsx`.
- **No scroll animation** — remove the `<Reveal>` wrapper inside `src/components/Section.jsx`.

Section-specific rules are grouped under comment headers further down the same file
(`/* ---------- hero ---------- */`, `/* ---------- projects ---------- */`, and so on).

---

## Put the project on GitHub

Create an empty repository on GitHub first (no README, no .gitignore — this project has both),
then from the `portfolio/` folder:

```bash
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

`node_modules/` and `dist/` are already excluded by `.gitignore`.

---

## Deploy with Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New → Project** and import the repository you just pushed.
3. Vercel detects Vite automatically. The settings should read:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**.

After about a minute you get a live URL like `your-repo.vercel.app`. No environment variables are
needed — this site has no backend and no secrets.

To use your own domain: **Project → Settings → Domains → Add**, then follow Vercel's DNS
instructions at your domain registrar.

### Alternative: deploy without GitHub

```bash
npm install -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

---

## Update the live website

Vercel watches the connected branch. Any push to `main` triggers a rebuild and redeploy:

```bash
git add .
git commit -m "Update projects section"
git push
```

The live URL updates automatically in a minute or two. Pushes to other branches get their own
preview URLs, which is a safe way to try a redesign before it goes live.

If a deploy fails, open the build log in the Vercel dashboard. The usual cause is a syntax error in
`src/data/profile.js` — a missing comma or an unclosed quote. Running `npm run build` locally
catches it before you push.

---

## Notes

- The site is fully static: no backend, no database, no API keys.
- Google Fonts is the only external request. To go fully offline, download the font files into
  `public/fonts/`, add `@font-face` rules to `global.css`, and remove the `<link>` in `index.html`.
- Accessibility: the navigation and project disclosures are real buttons with `aria-expanded`,
  focus is visible, and `prefers-reduced-motion` disables the animations.
