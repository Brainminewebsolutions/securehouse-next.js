# Backup of pages, 14 Nov 2026

Taken before the SEO content rewrites (fire resistant doors, garage doors,
sectional garage doors, side hinged garage doors, bespoke doors).

## What is here
- `code/app`, `code/components`, `code/lib`: every page route, component and
  schema file exactly as committed in git at commit 53a9f49 (before the rewrites).
  This is the full content AND design (markup, styles, images referenced).
- `Secure-House-old-page-content-14-Nov-2026.docx`: the readable text of every
  public page as it was live, plus each page's meta title and description.
  Blog posts and the thank-you page load their text from the database or at
  runtime, so they are not in the document.
- Images in `public/` were not copied (about 500 MB, and nothing in them was
  changed or deleted).

## Revert one page
Copy that page's files back from `code/` over the live folders, for example for
garage doors:
- `code/app/garage-doors/`           -> `app/garage-doors/`
- `code/components/garage-doors/`    -> `components/garage-doors/`
- the page's entry in `code/lib/page-schemas.ts` -> `lib/page-schemas.ts`

Or use git, which also has everything: `git checkout 53a9f49 -- app/garage-doors components/garage-doors`

## Revert everything
Copy `code/app`, `code/components` and `code/lib` back over the project folders,
or run `git checkout 53a9f49 -- app components lib` (this discards later changes).

New files added by the rewrites (components/seo-content, lib/*-content.ts,
lib/fire-resistant-doors-faq.ts and similar) can stay; nothing imports them
once the old pages are restored, but delete them if you want a clean revert.
