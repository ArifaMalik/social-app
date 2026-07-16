import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'

export default function PostActions({ post, likeCount, commentCount }) {
  const { currentUser, isAuthenticated } = useAuth()
  const { toggleLike, isLikedByUser } = usePosts()
  const navigate = useNavigate()

  const liked = isAuthenticated && isLikedByUser(post.id, currentUser.id)

  function handleLike(e) {
    e.stopPropagation()
    if (!isAuthenticated) {
      navigate('/login', { state: { message: 'Please login to interact' } })
      return
    }
    toggleLike(post.id, currentUser.id)
  }

  function handleComment(e) {
    e.stopPropagation()
    if (!isAuthenticated) {
      navigate('/login', { state: { message: 'Please login to interact' } })
      return
    }
    navigate(`/posts/${post.id}`)
  }

  return (
    <div className="flex items-center gap-4 text-sm text-ink-500 dark:text-ink-400">
      <button
        onClick={handleLike}
        className={`flex items-center gap-1.5 rounded-lg px-2 py-1 transition hover:bg-ink-50 dark:hover:bg-ink-800 ${
          liked ? 'font-medium text-coral-600' : ''
        }`}
      >
        <span>{liked ? '❤️' : '🤍'}</span>
        <span>{likeCount}</span>
      </button>
      <button
        onClick={handleComment}
        className="flex items-center gap-1.5 rounded-lg px-2 py-1 transition hover:bg-ink-50 dark:hover:bg-ink-800"
      >
        <span>💬</span>
        <span>{commentCount}</span>
      </button>
    </div>
  )
}
