# Hari Sandeep Annavarapu — Portfolio

A responsive personal portfolio built with React, Vite, and custom CSS. The content is based on the supplied resume.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Create a production build
```bash
npm run build
npm run preview
```
The production-ready website is generated in the `dist/` folder.

## Customize
- Edit profile links and contact information in `src/App.jsx`.
- Update skills, projects, education, certifications, and languages in the arrays near the top of `src/App.jsx`.
- Replace `public/resume.pdf` with an updated resume PDF if needed.

## Deploy
You can deploy this project to Vercel or Netlify:
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel or Netlify.
3. Use `npm run build` as the build command.
4. Set `dist` as the output directory.

## Notes
All project descriptions and qualifications are based on the provided resume. The design uses responsive layouts and includes navigation, project cards, contact links, and a resume download link.
