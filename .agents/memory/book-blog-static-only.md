---
name: Book Notes static-only architecture
description: Public reader post-submission was built then fully reverted; the blog is intentionally code-only for content.
---

The "Book Notes" blog was originally scoped as a static, curator-style personal
reading journal — new posts are added by editing `books.ts` in code, not
through any UI. A later task added a DB-backed "Add a Book" feature (posts
table, POST/GET `/posts` API, `/submit` page) that let readers submit posts.
The user then asked to remove that entirely, restoring the original
code-only model.

**Why:** The user wants sole control over what gets published — readers
should never be able to add content themselves, only the developer/agent
editing code.

**How to apply:** If asked to let readers add/submit content again, confirm
with the user first — this has been tried and explicitly reverted once
already. If reintroduced, remember to touch every layer consistently:
frontend pages/hooks, nav links, backend routes, DB schema, and the OpenAPI
spec (all four were touched when reverting, e.g. leftover generated
API-client code from an unused OpenAPI path causes no build errors but is
dead weight — regenerate codegen after spec changes).
