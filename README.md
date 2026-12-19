# GROK — Personal Brand

A dark, editorial personal website for Grok, built with Next.js, React, TypeScript, and custom CSS. Designed for deployment on Vercel.

## Stack
- Next.js App Router
- TypeScript / TSX
- React
- Custom CSS design tokens and responsive styles
- Lucide icons

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```

Import this repository into Vercel. The framework is detected as Next.js; use the repository root as the project root and leave the build/output settings at their defaults.

## Content customisation
The initial content is authored in `app/page.tsx`. Update the display name, biography, featured projects, email address, and social destinations before launch. The current email/social links are placeholders and must be replaced with verified public contact details.

## Design and quality standard
This project follows the Signature Experience standard in [grok369-cyber/Consistency-](https://github.com/grok369-cyber/Consistency-), particularly its guidance for typography, semantic design tokens, gradients, responsive behaviour, accessibility, reduced motion, performance, human-centred copy, and evidence-based review. See [AGENTS.md](./AGENTS.md).

## Deployment
Push to the connected GitHub production branch and Vercel will build and deploy automatically after the project is imported and linked.
