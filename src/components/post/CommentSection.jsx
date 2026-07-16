import { useState } from 'react'
import { Link } from 'react-router-dom'
import { storage } from '../../utils/storage'
import { formatDate } from '../../utils/helpers'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'

export default function CommentSection({ postId }) {
  const { currentUser, isAuthenticated } = useAuth()
  const { getCommentsForPost, addComment, deleteComment } = usePosts()
  const [text, setText] = useState('')
  const [confirmingId, setConfirmingId] = useState(null)

  const comments = getCommentsForPost(postId)
  const users = storage.getUsers()

  function handleAdd(e) {
    e.preventDefault()
    if (!text.trim()) return
    addComment(postId, currentUser.id, text.trim())
    setText('')
  }

  function handleDelete(commentId) {
    deleteComment(commentId)
    setConfirmingId(null)
  }

  return (
    <div className="mt-6">
      <h3 className="mb-4 text-sm font-semibold text-ink-700 dark:text-ink-200">
        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
      </h3>

      {isAuthenticated ? (
        <form onSubmit={handleAdd} className="mb-6 flex gap-3">
          <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
          <div className="flex flex-1 gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-sm text-ink-900 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-50"
            />
            <Button type="submit" size="sm" disabled={!text.trim()}>
              Post
            </Button>
          </div>
        </form>
      ) : (
        <p className="mb-6 rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-500 dark:bg-ink-800 dark:text-ink-400">
          <Link to="/login" className="font-medium text-brand-600 hover:underline dark:text-brand-400">
            Login
          </Link>{' '}
          to comment
        </p>
      )}

      <div className="flex flex-col gap-4">
        {comments.map((comment) => {
          const author = users.find((u) => u.id === comment.authorId)
          const isMine = isAuthenticated && currentUser.id === comment.authorId
          const isConfirming = confirmingId === comment.id

          return (
            <div key={comment.id} className="flex gap-3">
              <Avatar src={author?.avatar} name={author?.name || 'Unknown'} size="sm" />
              <div className="flex-1 rounded-xl bg-ink-50 px-4 py-2.5 dark:bg-ink-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                    {author?.name || 'Unknown user'}
                  </span>
                  <span className="text-xs text-ink-400">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="mt-0.5 text-sm text-ink-700 dark:text-ink-200">{comment.text}</p>

                {isMine && !isConfirming && (
                  <button
                    onClick={() => setConfirmingId(comment.id)}
                    className="mt-1 text-xs font-medium text-coral-600 hover:underline"
                  >
                    Delete
                  </button>
                )}
                {isMine && isConfirming && (
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span className="text-ink-500">Are you sure?</span>
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="font-medium text-coral-600 hover:underline"
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setConfirmingId(null)}
                      className="font-medium text-ink-500 hover:underline"
                    >
                      No
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
