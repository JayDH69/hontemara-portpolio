# Jhepy Hontemara Portfolio

A responsive personal portfolio built with Next.js App Router, JavaScript, React,
and Tailwind CSS.

## Features

- Five routed pages: Home, About, Projects, Skills, and Contact
- Shared navigation and footer in the root layout
- Responsive navigation with mobile hamburger menu
- Active route highlighting
- Dark and light theme toggle saved with local storage
- Reusable prop-based components
- Project category filtering with React hooks
- Skills rendered from a data array
- Controlled contact form with required-field and email validation
- Downloadable text resume
- Accessible labels and semantic HTML

## Tech Stack

- Next.js App Router
- React
- JavaScript
- Tailwind CSS
- Node.js and npm

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

```text
app/          Routes and shared layout
components/   Reusable UI components
data/         Project and skill data
public/       Resume and image assets
```

## Production Build

```bash
npm run build
npm start
```
