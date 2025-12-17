# DEV Bookmarks

A minimal bookmark manager app designed as a playground for testing AI coding workflows. Use this project to practice adding features with AI assistants like Claude, Cursor, or GitHub Copilot.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Shadcn/ui patterns** - Component architecture with CVA

## Getting Started

```bash
# Install dependencies
pnpm i / npm install

# Run development server
pnpm dev / npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Current Features

- Add bookmarks by entering a URL
- View all bookmarks in a clean list
- Click any bookmark to open in a new tab
- Keyboard support (Enter to add)
- Real-time bookmark count

## Potential Feature Ideas

Use these ideas to practice AI-assisted development:

1. **Categories/Tags** - Organize bookmarks with color-coded labels
2. **Search & Filter** - Find bookmarks by URL or title
3. **Favicon Fetching** - Automatically display site favicons
4. **Descriptions/Notes** - Add personal notes to bookmarks
5. **Delete Bookmarks** - Remove unwanted links
6. **Drag & Drop Reordering** - Manually sort your bookmarks
7. **Import/Export** - Backup and restore as JSON
8. **Dark Mode Toggle** - Switch between light and dark themes
9. **Bookmark Folders** - Hierarchical organization
10. **Duplicate Detection** - Warn when adding duplicate URLs
11. **Title Auto-fetch** - Scrape page titles automatically
12. **Keyboard Shortcuts** - Power user navigation
13. **Persistent Storage** - Save to localStorage or database
14. **Share Links** - Generate shareable bookmark collections

## Project Structure

```
dev-bookmarks/
├── app/
│   ├── page.tsx              # Main UI component
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Tailwind styles
│   └── api/
│       └── bookmarks/
│           └── route.ts      # REST API endpoints
├── components/
│   └── ui/                   # Reusable components
│       ├── button.tsx
│       ├── input.tsx
│       └── card.tsx
└── lib/
    └── utils.ts              # Utility functions
```

## Data Model

Current bookmark interface (defined in `app/page.tsx`):

```typescript
interface Bookmark {
  link: string;
}
```

## See Also

Check out [PROMPTS.md](./PROMPTS.md) for example prompts you can use to add features with AI assistants.
