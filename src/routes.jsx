import { useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Blog from './pages/Blog.jsx'
import Post from './pages/Post.jsx'
import { POSTS } from './posts'

/**
 * The prerendered pages. Nothing navigates through the router at runtime: links between pages are
 * plain <a> with relative hrefs, so each load gets its own prerendered HTML.
 *
 * The catch-all is for the github.io fallback, where every path carries a repo-name prefix the
 * routes above don't know. It picks the page by the path's last segment. It is not prerendered.
 */
const PAGES = { privacy: <Privacy />, terms: <Terms />, blog: <Blog /> }
for (const post of POSTS) PAGES[post.slug] = <Post post={post} />

function ByPath() {
  const last = useLocation().pathname.split('/').filter(Boolean).pop()
  return PAGES[last] ?? <Home />
}

export const routes = [
  { path: '/', element: <Home /> },
  { path: 'privacy', element: <Privacy /> },
  { path: 'terms', element: <Terms /> },
  { path: 'blog', element: <Blog /> },
  ...POSTS.map((post) => ({ path: `blog/${post.slug}`, element: <Post post={post} /> })),
  { path: '*', element: <ByPath /> },
]
