# Gumroad Gmail Sidebar Add-on

## Project Goal
A Google Workspace Add-on (Gmail) that extracts sender email addresses and fetches customer purchase details and license keys from the Gumroad API v2.

## Tech Stack
- **Platform**: Google Apps Script (GAS).
- **Development**: TypeScript via `@google/clasp`.
- **UI**: Apps Script `CardService`.

## Architectural Rules
- **Global Namespace**: GAS treats all files in the project as a single global scope. Do **NOT** use `import` or `export` statements.
- **Transpilation**: `clasp` handles `.ts` files by stripping types and renaming them to `.gs`. Keep code compatible with the V8 runtime.
- **Auth**: The Gumroad API token is managed via a hardcoded constant `GUMROAD_ACCESS_TOKEN` in `src/gumroad.ts` for ease of use in the Apps Script editor.

## Key Files
- `src/main.ts`: Entry points (`getHomeCard`, `getContextualAddOn`).
- `src/gumroad.ts`: Gumroad API client logic.
- `src/cards.ts`: UI layout and event handling.
- `src/appsscript.json`: Manifest (OAuth scopes, URL whitelists, triggers).

## Development Workflow
- **Push**: `npm run push` (executes `clasp push`).
- **Test**: Use the Apps Script Editor's "Test deployments" feature to preview in Gmail.
