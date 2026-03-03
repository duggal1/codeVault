# CodeVault

A lightweight, local-first code snippet manager built for speed and zero friction. Paste code anywhere, search instantly, and let the tool handle the organization.

## Why this exists

Most snippet managers are too heavy. They want you to sign up, sync to a cloud you don't control, and navigate three menus just to save a console log. 

CodeVault assumes you're busy. You hit `Cmd+V`, it detects the language, saves it locally, and stays out of your way.

## Architecture

We've moved past the monolithic "one giant file" approach. The codebase is broken down into modular units that actually make sense:

- `app/page.tsx`: The main entry point. It's clean because it doesn't do the heavy lifting.
- `components/code-vault/`: The UI primitives. Sidebar, Editor, Viewer—each has a single responsibility.
- `hooks/`: The logic. State management, persistence, and event listeners live here.
- `lib/`: The "boring" stuff. Constants and pure utility functions that don't need to know about React.
- `types/`: Domain models. If you need to know what a `Snippet` is, look here.

## Tech Stack

- **Next.js 16.1**: Using the latest App Router patterns.
- **TypeScript**: Strict types because we're professionals.
- **Tailwind CSS**: For a calm, minimal aesthetic that focuses on content.
- **Hugeicons**: Clean, modern iconography.
- **Prism**: Reliable syntax highlighting.

## Getting Started

```bash
bun install
bun dev
```

Open `http://localhost:3000` and start pasting. Everything stays in your browser's `localStorage`. No databases, no servers, no headaches.

---

*Built with a focus on simplicity and performance.*
