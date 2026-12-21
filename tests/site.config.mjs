// What the shared tests (general / browser) need to know about this site.

import { POSTS } from '../src/posts.js'

export const site = {
  origin: 'https://pomalo.lifestyle',
  // The github.io project-pages path, which the same build must also work under.
  subPath: '/pomalo-web/',
  pages: [
    { path: '/', lang: 'en', indexable: true, minText: 500, jsonLd: false },
    { path: '/privacy/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
    { path: '/terms/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
    { path: '/blog/', lang: 'en', indexable: true, minText: 200, jsonLd: false },
    ...POSTS.map((p) => ({ path: `/blog/${p.slug}/`, lang: 'en', indexable: true, jsonLd: false })),
  ],
  notFoundPage: true,
}
