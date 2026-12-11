# B.Tech AI & ML Student Personal Portfolio

A modern, dark-themed personal portfolio website built with React, TypeScript, Tailwind CSS, and Motion for a B.Tech Artificial Intelligence and Machine Learning student.

## Features

- **Hero & Overview**: Editable full name, title, subtitle, introduction, profile photo upload/URL, social links (GitHub, LinkedIn, Email), and primary CTAs.
- **About Me & Education Timeline**: Structured 4-part About section and academic timeline featuring B.Tech in Artificial Intelligence and Machine Learning at REVA University (2025–2029).
- **Technical Skills**: Categorized skills (Programming, Web Development, Database, Tools, AI & ML) with interactive, user-editable animated progress bars (no invented default levels).
- **Projects Showcase**: Cards for *Resource Intelligence – Classroom Availability Finder*, *Smart To-Do List Management System*, and editable future project slots with lightbox previews and safe URL attachment.
- **Certifications & Achievements**: Interactive modals to upload certificate images, names, organizations, and dates, plus editable achievement placeholders.
- **Contact Form & Browser Customizer**: Validated contact form with thank-you confirmation, live browser customization saved in `localStorage`, and JSON export/import.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs on port `3000`):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Customizing Default Source Data

You can customize everything directly in the browser using **Inline Edit** or **Profile** in the overview bar, then export your configuration via **Backup & Deploy → Export JSON**. To bake your personal details permanently into source code, update `src/data/defaultPortfolio.ts`.

## Deployment

After running `npm run build`, deploy the generated `dist/` directory to any static hosting platform:

- **Vercel**: Connect your repository or run `npx vercel --prod` (Build command: `npm run build`, Output directory: `dist`).
- **Netlify**: Drag and drop `dist/` or connect your Git repository (Build command: `npm run build`, Publish directory: `dist`).
- **Firebase Hosting**: Run `firebase init hosting` (set public directory to `dist` and configure as a single-page app) followed by `firebase deploy`.
