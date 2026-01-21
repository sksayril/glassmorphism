# NEUVO WEBTECH - Glassmorphism Website

A modern, dark-themed website built with Next.js, TypeScript, and Tailwind CSS featuring glassmorphism design effects.

## Features

- **Modern Design**: Dark theme with glassmorphism effects
- **Responsive Layout**: Works seamlessly on all devices
- **Next.js 14**: Built with the latest Next.js App Router
- **TypeScript**: Fully typed for better development experience
- **Tailwind CSS**: Utility-first CSS framework for styling

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Home page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section with form
│   └── Services.tsx     # Services section
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- PostCSS
- Autoprefixer

## Build for Production

```bash
npm run build
npm start
```
