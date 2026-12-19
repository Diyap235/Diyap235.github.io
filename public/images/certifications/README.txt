PLACEHOLDER — Add individual certificate scan images here.

Folder path: public/images/certifications/

Example filename:
  oracle-ai-agent-studio.jpg

Then update the matching record in src/data/portfolio.js:
  image: "/images/certifications/oracle-ai-agent-studio.jpg",

Notes:
- Use individual certificate scans (JPEG, PNG, or WebP) rather than multi-certificate collage screenshots.
- Aspect ratios are preserved automatically with object-fit: contain (no cropping).
- Any record with image: null (or a missing file) displays a clean editorial issuer plate instead.
