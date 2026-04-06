# YouTube Shorts Generator

## Current State
New project. Empty backend actor. No frontend beyond scaffold.

## Requested Changes (Diff)

### Add
- Full multi-screen interactive SaaS demo UI (frontend-only, no real API calls)
- Landing/Input screen with YouTube URL input, duration selector (15s/30s/60s), content style selector, and CTA
- Processing screen with animated step-by-step progress (6 steps), percentage bar, and simulated completion
- Results screen with a grid of 4 short video cards (simulated thumbnails, titles, viral scores), variations panel, preview player modal (9:16), download/export buttons
- Advanced features panel: auto-generated titles/hashtags/descriptions, AI thumbnail preview, batch processing input
- Caption customization panel: font selector, color picker, position selector (top/middle/bottom), bold/animated toggle
- Left sidebar with user history/previous projects list and "New Project" button
- Top nav with account menu dropdown (Upgrade, Settings, Logout)
- Smooth animated transitions between screens
- All state and data fully simulated with realistic fake content

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. App-level state machine: `input | processing | results` screens with React state
2. Landing screen: URL input, duration tabs, style selector grid, Generate button
3. Processing screen: useEffect timer simulation cycling through 6 named steps, animated progress bar, step indicator with checkmarks
4. Results screen:
   - 4 fake short cards with thumbnail color blocks, titles, duration pills, viral score badges
   - Variations panel tabs (Caption Style, Hook, Voiceover, Editing Style)
   - Preview modal (9:16 aspect ratio dark player with play controls)
   - Per-card download + export buttons
5. Caption customization side panel (toggle-able): font dropdown, color swatches, position pills, bold/animated toggles
6. Batch processing section: add multiple URL inputs
7. Left history sidebar: list of past projects with status and duration
8. Top nav: logo, nav links, user avatar menu
9. All transitions animated (fade/slide) with Tailwind + CSS transitions
