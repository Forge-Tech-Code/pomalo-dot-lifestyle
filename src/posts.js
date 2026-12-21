/**
 * The blog's posts, newest first. Each body is src/posts/<slug>.jsx, registered in src/pages/Post.jsx.
 * Plain data without JSX, so tests/site.config.mjs can read it too. A new post also needs a line in
 * public/sitemap.xml.
 */
export const POSTS = [
  {
    slug: 'how-to-breathe-slowly',
    title: 'How to breathe slowly, without trying too hard',
    description: 'Four seconds in, six seconds out. How to find a slow breath that suits you, what to do when it feels like work, and when to stop.',
    date: '2026-12-21',
    author: 'Beka',
  },
]

/** "21 December 2026". Fixed to UTC, so the prerendered page and the browser agree. */
export const postDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
