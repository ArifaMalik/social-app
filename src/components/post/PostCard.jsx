import { Link, useNavigate } from 'react-router-dom'
import { storage } from '../../utils/storage'
import { formatDate } from '../../utils/helpers'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'
import Avatar from '../ui/Avatar'
import PostActions from './PostActions'

export default function PostCard({ post }) {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { getLikeCount, getCommentCount } = usePosts()

  const author = storage.getUsers().find((u) => u.id === post.authorId)
  const likeCount = getLikeCount(post.id)
  const commentCount = getCommentCount(post.id)

  function goToPost() {
    navigate(`/posts/${post.id}`)
  }

  function goToProfile(e) {
    e.stopPropagation()
  }

  if (!isAuthenticated) {
    // fallback guard, not expected to render without author
  }

  return (
    <article
      onClick={goToPost}
      className="cursor-pointer rounded-2xl border border-ink-200 bg-white p-5 shadow-card transition hover:border-brand-300 dark:border-ink-800 dark:bg-ink-900"
    >
      <div className="flex items-center gap-3">
        <Link to={`/profile/${post.authorId}`} onClick={goToProfile}>
          <Avatar src={author?.avatar} name={author?.name || 'Unknown'} size="md" />
        </Link>
        <div className="min-w-0">
          <Link
            to={`/profile/${post.authorId}`}
            onClick={goToProfile}
            className="block truncate font-semibold text-ink-900 hover:text-brand-600 dark:text-ink-50 dark:hover:text-brand-400"
          >
            {author?.name || 'Unknown user'}
          </Link>
          <p className="text-xs text-ink-400">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-line text-sm text-ink-700 line-clamp-3 dark:text-ink-200">
        {post.description}
      </p>

      {post.image && (
        <div className="mt-3 overflow-hidden rounded-xl">
          <img src={post.image} alt="Post attachment" className="max-h-96 w-full object-cover" />
        </div>
      )}

      <div className="mt-4 border-t border-ink-100 pt-3 dark:border-ink-800">
        <PostActions post={post} likeCount={likeCount} commentCount={commentCount} />
      </div>
    </article>
  )
}
