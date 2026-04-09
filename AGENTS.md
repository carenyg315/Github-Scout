# GitHub Scout - Agent Instructions

## Project Context

A Vue 3 beginner project for searching and exploring GitHub. The user is new to JavaScript frameworks—only knows HTML.

## Core Rules

### Language & Explanations

- **No Vue jargon**: Never use `ref`, `reactive`, `composable`, `lifecycle`, `hooks`, `provide/inject`, or `computed`
- **Use everyday analogies**: "boxes" for data storage, "switches" for toggling states, "label maker" for creating tags, "mail carrier" for fetching data
- **Example**: Instead of "the reactive ref updates", say "when the user types, the search box sends the words to a helper that finds matching repos"

### Code Style

- **Small chunks**: Write code in tiny pieces (5-15 lines max before testing)
- **Plain-language comments**: Every code block needs a comment explaining WHAT it does in simple words, not HOW Vue does it
- **Break down complexity**: If something feels advanced, split it into simpler HTML-like steps first
- **Verify often**: After every small change, run `npm run dev` and check it works

## Commands

```bash
npm run dev     # Start the website (runs at http://localhost:5173)
npm run build  # Create the final website files
npm run lint   # Check code for style problems
```

## Architecture Notes

- `src/App.vue` - The main page container
- `src/components/` - Reusable pieces of the page (buttons, cards, search boxes)
- `src/utils/` or `src/helpers/` - Helper boxes that do calculations or fetch data

## GitHub API Notes

- Uses GitHub's public search API (no auth needed for basic searches)
- API has rate limits—warn if making too many rapid requests

## Workflow

1. Make a small change
2. Explain it with a simple analogy
3. Run `npm run dev`
4. Check it works in browser
5. Repeat
