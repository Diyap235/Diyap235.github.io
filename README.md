# Diya Prajapati — Interactive Bookshelf Portfolio

A premium, interactive personal portfolio built with **React + Vite**. The central feature is an editorial digital library where each book on the shelf opens a chapter of your professional journey.

**Live URL:** https://Diyap235.github.io/

---

## Certifications & Learning Section (Book 09)

The **09 — Certifications & Learning** book opens an interactive, filterable certificate gallery sorted newest-first, with a **Selected Highlights** strip, a detailed view modal, a **Copy ID** button, optional credential verification links, and an enlargeable image lightbox when certificate scans are supplied.

### 1. Where Certification Records Are Stored

All certification records and categories live in one central file:

```text
src/data/portfolio.js
```

Look for these two exports:

- `certificationCategories` — controls the order of category filter buttons.
- `certifications` — holds the list of certificate objects displayed in the gallery.

You do **not** need to edit any React component files to manage your certificates.

### 2. How to Add Another Certificate

Open `src/data/portfolio.js`, scroll to the `certifications` array, and add a new object inside the brackets (make sure to keep a comma after the previous entry):

```js
{
  id: "unique-short-id",                  // Unique slug, e.g. "aws-cloud-practitioner"
  title: "Certificate Title",             // Exact title as issued
  issuer: "Issuing Organisation",         // e.g. "Amazon Web Services (AWS)"
  issueDate: "January 2027",              // "Month YYYY" format, or null if unknown
  credentialId: "ABC123XYZ",              // Exact ID string, or null if not supplied
  credentialUrl: null,                    // Full https:// verification URL, or null
  category: "Cloud & Generative AI",      // Matches an entry in certificationCategories
  type: "course",                         // "certification" | "specialization" | "course" | "badge"
  image: null,                            // "/images/certifications/file.jpg" or null
  skills: ["Skill One", "Skill Two"],     // Optional list of skills, or []
  featured: false,                        // Set true to highlight at the top of All Certifications
},
```

Tip: Leave `issueDate`, `credentialId`, `credentialUrl`, or `image` as `null` whenever a detail is unavailable. The UI hides missing fields cleanly instead of showing placeholders or broken links.

### 3. How to Add a Certificate Image

1. Place your **individual** certificate scan (JPEG, PNG, or WebP) inside:
   ```text
   public/images/certifications/
   ```
   Example: `public/images/certifications/oracle-ai-agent-studio.jpg`
2. Open `src/data/portfolio.js` and find the matching certificate object.
3. Update its `image` field to start with `/images/certifications/`:
   ```js
   image: "/images/certifications/oracle-ai-agent-studio.jpg",
   ```
4. Save the file. The gallery preserves the image's natural aspect ratio (no cropping) and automatically enables the **Enlarge Certificate** lightbox inside the detail view. If an image file is missing, the card gracefully falls back to an editorial issuer plate.

### 4. How to Add a Credential Verification URL

1. Find the certificate object in `src/data/portfolio.js`.
2. Replace `credentialUrl: null` with the full verification URL in quotes:
   ```js
   credentialUrl: "https://coursera.org/verify/X5K9ILN4CF97",
   ```
3. The **View Credential** button will automatically appear in that certificate's detail modal. Entries with `credentialUrl: null` never show a fake or dead link.

### 5. How to Add a New Category

1. Open `src/data/portfolio.js` and find `certificationCategories`.
2. Add your new category name to the array:
   ```js
   export const certificationCategories = [
     "Software Engineering",
     "Artificial Intelligence & Machine Learning",
     "Data Science & Analytics",
     "Cloud & Generative AI",
     "Programming & Computer Science",
     "Web Development & API Development",
     "Cloud & Leadership",
     "Software Development",
     "Cybersecurity", // <-- new category
   ];
   ```
3. Use that exact string for the `category` field on any certificate object. The filter tab and item count update automatically.

*(If you assign a brand-new `category` string to a certificate without adding it to `certificationCategories`, the gallery still displays it automatically at the end of the filter rail.)*

### 6. How to Update Issue Dates

1. Find the certificate in `src/data/portfolio.js`.
2. Edit `issueDate` using `"Month YYYY"` format (for example, `"March 2027"`), or `"YYYY"` if only the year is known.
3. The gallery automatically re-sorts newest first. Entries with `issueDate: null` appear at the end of the list.

### 7. How to Remove an Outdated Record

1. Open `src/data/portfolio.js` and locate the certificate object inside `certifications` (from its opening `{` to its closing `},`).
2. Delete that block and save the file.
3. If it had an image file in `public/images/certifications/` that you no longer need, you can delete that file too.

---

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```
