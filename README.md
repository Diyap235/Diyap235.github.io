# Diya Prajapati — Interactive Bookshelf Portfolio

A premium, interactive personal portfolio built with **React + Vite + Framer Motion**. The central feature is an editorial digital library where each book on the shelf opens a chapter of your professional journey.

**Live URL:** https://Diyap235.github.io/

---

## Table of Contents

1. [Project overview](#project-overview)
2. [Quick start (run locally)](#quick-start)
3. [How to update content](#how-to-update-content)
   - [Change your profile photo](#1-change-your-profile-photo)
   - [Update your introduction](#2-update-your-introduction)
   - [Add a project](#3-add-a-project)
   - [Add a project screenshot](#4-add-a-project-screenshot)
   - [Add an achievement](#5-add-an-achievement)
   - [Add experience](#6-add-experience)
   - [Add leadership events](#7-add-leadership-events)
   - [Add a publication](#8-add-a-publication)
   - [Update skills](#9-update-skills)
   - [Change social links](#10-change-social-links)
   - [Replace the resume PDF](#11-replace-the-resume-pdf)
4. [Deploy to GitHub Pages](#deploy-to-github-pages)
5. [Project file structure](#project-file-structure)
6. [Technology stack](#technology-stack)
7. [Missing assets checklist](#missing-assets-checklist)

---

## Project overview

The portfolio is built as a static React application. All personal content lives in a **single data file**:

```
src/data/portfolio.js
```

You can add, change, or remove any section content by editing only that file. You should never need to touch the React component files for ordinary content updates.

---

## Quick start

### Prerequisites

- Node.js 18 or later (download at https://nodejs.org)
- npm (comes with Node.js)

### Steps

```bash
# 1. Open a terminal and navigate to the project folder
cd C:\Users\hites\DiyaPortfolio

# 2. Install dependencies (only needed once, or after adding new packages)
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# The terminal will show a URL like http://localhost:5173
# Open that URL in your browser
```

To stop the server, press `Ctrl + C` in the terminal.

---

## How to update content

**All changes are made in one file: `src/data/portfolio.js`**

Open the file in any code editor (VS Code is recommended).

---

### 1. Change your profile photo

1. Prepare your photo — recommended size: **640×800px**, format: JPEG or WebP
2. Name it exactly: `diya-profile.jpg`
3. Place it at: `public/images/diya-profile.jpg`
4. That's it — the hero section will automatically show your photo

If the photo is missing, an elegant placeholder with your initials appears instead.

---

### 2. Update your introduction

Open `src/data/portfolio.js` and find the `about` object:

```js
export const about = {
  summary: "...",   // ← Change this for the intro paragraph in the About book
  bio: [
    "...",          // ← First paragraph
    "...",          // ← Second paragraph (add more items to the array as needed)
  ],
  // ...
};
```

Also update the `profile` object at the top for the hero section:

```js
export const profile = {
  tagline: "...",      // ← The italic line under your name
  description: "...",  // ← The paragraph below the tagline
};
```

---

### 3. Add a project

Find the `projects` array in `src/data/portfolio.js` and add a new object:

```js
{
  id: "my-new-project",           // unique slug (no spaces)
  title: "Project Name",
  subtitle: "One-line description",
  year: "2026",
  description: "What is it?",
  problem: "What problem did it solve?",
  implementation: "How did you build it?",
  outcomes: [
    "Outcome 1",
    "Outcome 2",
  ],
  technologies: ["React", "Node.js"],
  github: "https://github.com/...",   // null if none
  live: "https://...",                // null if none
  color: "#89947A",                   // book accent colour (optional)
},
```

---

### 4. Add a project screenshot

1. Add your image to `public/images/` — example: `public/images/my-project.png`
2. In `src/data/portfolio.js`, add a `screenshot` field to the project:

```js
screenshot: "/images/my-project.png",
```

The ProjectsContent component in `BookModal.jsx` can be updated to display it.

---

### 5. Add an achievement

Find the `achievements` array in `src/data/portfolio.js`:

```js
{
  title: "Competition Name",
  highlight: "Rank X",        // ← The large featured text
  detail: "One-line detail",
  category: "Hackathon",      // Academic / Hackathon / Competition / Open Source
},
```

---

### 6. Add experience

Find the `experience` array in `src/data/portfolio.js`:

```js
{
  id: "new-role",
  role: "Your Role Title",
  organisation: "Company / Organisation Name",
  duration: "Month Year – Month Year",
  type: "Industry",   // Industry / Leadership / Open Source / Internship
  responsibilities: [
    "What you did",
    "Another responsibility",
  ],
  note: null,   // or "Any footnote or additional context"
},
```

---

### 7. Add leadership events

Find the `leadership` object in `src/data/portfolio.js`.

To update the highlights grid:
```js
highlights: [
  {
    label: "700+",
    description: "Description of this milestone",
  },
  // Add more items here
],
```

To add new initiatives:
```js
initiatives: [
  "Existing initiative",
  "New initiative you organised",   // ← Add here
],
```

---

### 8. Add a publication

Find the `publications` array in `src/data/portfolio.js`:

```js
{
  title: "Title of your article or paper",
  year: "2026",
  publisher: "Publisher Name",
  description: "Brief description of what the piece is about.",
  url: "https://link-to-publication.com",
},
```

---

### 9. Update skills

Find the `skills` object in `src/data/portfolio.js`:

```js
export const skills = {
  "Category Name": ["Skill 1", "Skill 2", "Skill 3"],
  // Add a new category by adding a new key-value pair:
  "New Category": ["Tool A", "Tool B"],
};
```

---

### 10. Change social links

Find the `profile` object at the top of `src/data/portfolio.js`:

```js
export const profile = {
  email: "your@email.com",
  github: "https://github.com/YourUsername",
  linkedin: "https://www.linkedin.com/in/your-profile/",
};
```

Also update the same links in the `contact` object at the bottom of the file.

---

### 11. Replace the resume PDF

1. Obtain your latest resume as a PDF
2. Name it `resume.pdf`
3. Replace the file at: `public/documents/resume.pdf`
4. The download filename shown to visitors is controlled by:

```js
export const profile = {
  resumeFilename: "Diya_Prajapati_Resume.pdf",  // ← Change this if you want
};
```

---

## Deploy to GitHub Pages

### First-time setup

1. **Create a repository** on GitHub named exactly: `Diyap235.github.io`
2. **Push your code:**
   ```bash
   cd C:\Users\hites\DiyaPortfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Diyap235/Diyap235.github.io.git
   git push -u origin main
   ```
3. **Enable GitHub Pages** in your repository:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **GitHub Actions**
   - Save

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically build and deploy your site every time you push to the `main` branch.

### After that, to deploy updates:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Actions will build and deploy automatically — usually within 2 minutes.

### View your live site

https://Diyap235.github.io/

---

## Project file structure

```
DiyaPortfolio/
│
├── public/
│   ├── images/
│   │   └── diya-profile.jpg        ← Add your photo here
│   ├── documents/
│   │   └── resume.pdf              ← Add your resume here
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              — Navigation bar
│   │   ├── Hero.jsx                — Hero / landing section
│   │   ├── Bookshelf.jsx           — Interactive bookshelf
│   │   ├── BookModal.jsx           — Side panel opened by each book
│   │   └── Footer.jsx              — Footer / contact closing
│   │
│   ├── data/
│   │   └── portfolio.js            ← EDIT THIS FILE TO UPDATE CONTENT
│   │
│   ├── styles/
│   │   └── global.css              — Design tokens and global styles
│   │
│   ├── App.jsx                     — Root component
│   └── main.jsx                    — React entry point
│
├── .github/
│   └── workflows/
│       └── deploy.yml              — GitHub Pages CI/CD workflow
│
├── index.html                      — HTML entry with SEO meta tags
├── vite.config.js                  — Vite configuration
├── package.json
└── README.md                       — This file
```

---

## Technology stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool and dev server |
| Framer Motion | Smooth animations |
| Lucide React | Consistent icon set |
| DM Serif Display | Editorial serif headings |
| DM Sans | Clean body text |
| GitHub Pages | Static hosting |
| GitHub Actions | Automated deployment |

---

## Missing assets checklist

Before going live, place these two files:

| File | Path | Status |
|---|---|---|
| Profile photo | `public/images/diya-profile.jpg` | ⬜ Needed |
| Resume PDF | `public/documents/resume.pdf` | ⬜ Needed |

The site works without these files — a placeholder appears for the photo, and the resume download button still functions (but will return a 404 until the PDF is added).

---

*Designed and built by Diya Prajapati — 2026*
