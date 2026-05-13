import { useParams, Link } from 'react-router-dom'
import { useFetch } from '../hooks'
import { LoadingSpinner, ErrorMessage, Card } from '../components/shared'

export default function PostDetail() {
  const { postId } = useParams()
  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  )
  const { data: comments } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
  )

  if (loading) return <LoadingSpinner text="Loading post..." />
  if (error) return <ErrorMessage message={error} />

  return (
    <div>
      <Link to="/posts" style={{ color: 'var(--accent)', fontSize: 14, display: 'inline-block', marginBottom: '1.5rem' }}>
        ← Back to Posts
      </Link>

      <Card style={{ marginBottom: '1.5rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 8 }}>Post #{post?.id}</p>
        <h1 style={{ textTransform: 'capitalize', marginBottom: '1rem', fontSize: 24 }}>
          {post?.title}
        </h1>
        <p style={{ lineHeight: 1.7, color: '#444' }}>{post?.body}</p>
      </Card>

      {comments && (
        <div>
          <h2 style={{ marginBottom: '1rem', fontSize: 18 }}>💬 Comments ({comments.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {comments.map(c => (
              <Card key={c.id} style={{ padding: '1rem' }}>
                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{c.name}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{c.email}</p>
                <p style={{ fontSize: 14, marginTop: 6 }}>{c.body}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
