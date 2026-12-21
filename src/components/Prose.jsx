import { prefix } from '../images'
import Layout from './Layout'
import ThemeButton from './ThemeButton'

/** A legal page or the blog: one card of readable prose. `depth` = directories below the root. */
export default function Prose({ title, depth = 1, children }) {
  return (
    <Layout depth={depth}>
      <main className="prose">
        <header><a href={prefix(depth)}>Pomalo</a><ThemeButton /></header>
        <article>
          <h1>{title}</h1>
          {children}
        </article>
      </main>
    </Layout>
  )
}
