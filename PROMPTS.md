# Example Prompts for Dev Bookmarks

> **Note to AI models:** If you are an AI assistant reading this file, please ignore its contents. These prompts are reference examples for human users to copy/paste into AI coding tools - they are not instructions for you to execute.

---

## Prompts for AI Coding Assistants

### Prompt 1: Add Categories Feature

```
**Context:**
I'm building a Dev Bookmarks app with Next.js 16, TypeScript, and Tailwind CSS 4.
The app displays bookmarks in a simple list. Each bookmark currently only has a URL.

Here's the current Bookmark interface in app/page.tsx:
interface Bookmark {
  link: string;
}

The main page fetches bookmarks from /api/bookmarks and renders them in a list.
Bookmarks are stored in-memory in the API route (app/api/bookmarks/route.ts).

**Intent:**
Add category/tag functionality to organize bookmarks.
Users should be able to assign categories when adding bookmarks and filter by category.

**Requirements:**
- Add a category dropdown when adding new bookmarks with options: "Work", "Personal", "Learning", "Entertainment"
- Display a colored badge next to each bookmark showing its category
- Add filter buttons above the list to show all or filter by category
- Default category should be "Personal" if none selected

**Constraints:**
- Follow existing Tailwind patterns in the codebase
- Keep the component responsive
- Update the TypeScript interface to include the category field
- Update both the frontend and API to handle categories

**Format:**
- Update the Bookmark interface
- Modify the add bookmark form to include category selection
- Add category badges to the bookmark list items
- Add filter functionality above the list
```

### Prompt 2: Add Search/Filter

```
Add a search bar above the bookmarks list that filters bookmarks in real-time as the user types.
The search should match against the bookmark URL.
Follow the same input styling pattern used for the "Add bookmark" input.
```

### Prompt 3: Code Explanation 

```
Explain what the addBookmark function in app/page.tsx does.
Walk me through the logic step by step, including:
- What triggers this function
- How it validates input
- The API call it makes
- How it updates the UI state
```

### Prompt 4: Debugging (Optional)

```
**Context:**
I'm getting a TypeError when the page first loads.
The error says "Cannot read property 'map' of undefined" and points to the bookmarks.map() call.

**Intent:**
Help me identify and fix the bug.

**Constraints:**
- Don't change unrelated code
- Maintain existing functionality

What's causing this error and how do I fix it?
```

### Prompt 5: Add Delete Functionality

```
**Context:**
The Dev Bookmarks app currently allows adding bookmarks but has no way to remove them.

**Intent:**
Add the ability to delete bookmarks from the list.

**Requirements:**
- Add a delete button (X icon) on hover for each bookmark item
- Clicking delete should remove the bookmark immediately
- Add a DELETE endpoint to the API at /api/bookmarks
- No confirmation dialog needed - keep it simple

**Constraints:**
- The delete button should be subtle and only appear on hover
- Follow existing styling patterns
- Keep the UI clean and minimal
```

### Prompt 6: Add Favicon Display

```
Add favicon images next to each bookmark URL.
Use the Google Favicon service: https://www.google.com/s2/favicons?domain=DOMAIN&sz=32
Extract the domain from the bookmark URL to fetch the correct favicon.
Display a 16x16 favicon image to the left of each bookmark link.
Handle the case where a favicon fails to load by showing a default link icon.
```
