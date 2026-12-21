import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { prefix } from '../images'
import { POSTS, postDate } from '../posts'

export default function Blog() {
  return (
    <Prose title="Blog">
      <Seo title="The Pomalo blog: slow notes" description="Short, quiet notes on breathing, sound and silence, from the makers of Pomalo." path="blog/" />
      <p className="lede">Short, quiet notes on breathing, sound and silence.</p>
      {POSTS.map((post) => (
        <section key={post.slug}>
          <h2><a href={`${prefix(1)}blog/${post.slug}/`}>{post.title}</a></h2>
          <p className="date">By {post.author}, <time dateTime={post.date}>{postDate(post.date)}</time></p>
          <p>{post.description}</p>
        </section>
      ))}
    </Prose>
  )
}
