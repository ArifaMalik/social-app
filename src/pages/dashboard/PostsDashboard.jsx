import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'
import { formatDate } from '../../utils/helpers'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'

function statusOf(post) {
  if (post.isDraft) return 'draft'
  return post.isPublic ? 'public' : 'private'
}

export default function PostsDashboard() {
  const { currentUser } = useAuth()
  const { getPostsByAuthor, deletePost, togglePostVisibility, publishPost, getLikeCount, getCommentCount } =
    usePosts()
  const [deleteTarget, setDeleteTarget] = useState(null)

  const posts = getPostsByAuthor(currentUser.id)

  function confirmDelete() {
    if (deleteTarget) {
      deletePost(deleteTarget.id)
      setDeleteTarget(null)
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink-900 dark:text-ink-50">My Posts</h1>
        <Link to="/dashboard/create">
          <Button size="sm">+ New Post</Button>
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 py-16 text-center dark:border-ink-700">
          <p className="text-ink-500 dark:text-ink-400">You haven't created any posts yet.</p>
          <Link to="/dashboard/create" className="mt-4 inline-block">
            <Button size="sm">Create your first post!</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between dark:border-ink-800 dark:bg-ink-900"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant={statusOf(post)} />
                  <span className="text-xs text-ink-400">{formatDate(post.createdAt)}</span>
                </div>
                <p className="mt-1 truncate text-sm text-ink-700 dark:text-ink-200">{post.description}</p>
                <p className="mt-1 text-xs text-ink-400">
                  ❤️ {getLikeCount(post.id)} · 💬 {getCommentCount(post.id)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link to={`/dashboard/edit/${post.id}`}>
                  <Button size="sm" variant="secondary">
                    Edit
                  </Button>
                </Link>
                {post.isDraft ? (
                  <Button size="sm" variant="primary" onClick={() => publishPost(post.id)}>
                    Publish
                  </Button>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => togglePostVisibility(post.id)}>
                    {post.isPublic ? 'Make Private' : 'Make Public'}
                  </Button>
                )}
                <Button size="sm" variant="danger" onClick={() => setDeleteTarget(post)}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete this post?">
        <p className="text-sm text-ink-500 dark:text-ink-400">
          This will permanently remove the post along with its comments and likes. This can't be undone.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  )
}
