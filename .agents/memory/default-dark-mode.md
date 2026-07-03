---
name: Default dark mode via index.html
description: How to make a Vite/React app load in dark mode by default without a runtime toggle.
---

To make a Tailwind-based app (using the `@custom-variant dark (&:is(.dark *))` pattern with light/dark CSS variable blocks in `index.css`) load in dark mode by default, add `class="dark"` directly to the `<html>` tag in `index.html`, rather than toggling a class via JS/localStorage at runtime.

**Why:** Simpler and avoids a flash of light-mode content on load when the user wants dark mode as the permanent default (no toggle requested).

**How to apply:** Only do this when the user wants dark mode as the fixed default with no light/dark toggle in the UI. If a toggle is needed later, switch to a theme-provider pattern that reads/writes the class based on user preference.
