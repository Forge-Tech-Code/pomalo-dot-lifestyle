import PlayButton from '../components/PlayButton'
import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { postDate } from '../posts'
import BreatheSlowly from '../posts/how-to-breathe-slowly'

const BODIES = { 'how-to-breathe-slowly': BreatheSlowly }

export default function Post({ post }) {
  const Body = BODIES[post.slug]
  return (
    <Prose title={post.title} depth={2}>
      <Seo title={post.title} description={post.description} path={`blog/${post.slug}/`} type="article" />
      <p className="date">By {post.author}, <time dateTime={post.date}>{postDate(post.date)}</time></p>
      <Body />
      <div className="end">
        <p>Pomalo is a quiet app with a ring to breathe along with.</p>
        <PlayButton />
        <p><a href="../">More from the blog</a></p>
      </div>
    </Prose>
  )
}
