---
name: Book Notes optional growth charts
description: Pattern for adding a recharts-based growth chart to a book post in the Book Notes blog.
---

`BookPost` in `artifacts/book-blog/src/data/books.ts` has an optional `chart?: GrowthChartConfig` field (title, caption, series with key/label/color, and yearly data points). When present, `Book.tsx` renders `GrowthChart` (recharts `LineChart`, dark-mode themed) roughly halfway through the article body, splitting the takeaway paragraphs around it.

**Why:** Not every book post needs a chart — only add one when there's a genuinely illustrative, well-known data series (e.g., a firm's AUM growth) to compare. Figures should be labeled as rounded/approximate estimates for illustration, not treated as sourced financial data.

**How to apply:** To add a chart to a new post, add a `chart` object to that book's entry in `books.ts` — no changes to `Book.tsx` or `GrowthChart.tsx` are needed, they pick it up automatically.
