import { useParams, Link, Navigate } from 'react-router-dom'
import { storage } from '../utils/storage'
import { formatDate } from '../utils/helpers'
import { usePosts } from '../hooks/usePosts'
import Avatar from '../components/ui/Avatar'
import PostActions from '../components/post/PostActions'
import CommentSection from '../components/post/CommentSection'

export default function PostDetailPage() {
  const { postId } = useParams()
  const { getPostById, getLikeCount, getCommentCount } = usePosts()

  const post = getPostById(postId)

  if (!post) {
    return <Navigate to="/404" replace />
  }

  const author = storage.getUsers().find((u) => u.id === post.authorId)
  const likeCount = getLikeCount(post.id)
  const commentCount = getCommentCount(post.id)

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <article className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card dark:border-ink-800 dark:bg-ink-900">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${post.authorId}`}>
            <Avatar src={author?.avatar} name={author?.name || 'Unknown'} size="md" />
          </Link>
          <div>
            <Link
              to={`/profile/${post.authorId}`}
              className="block font-semibold text-ink-900 hover:text-brand-600 dark:text-ink-50 dark:hover:text-brand-400"
            >
              {author?.name || 'Unknown user'}
            </Link>
            <p className="text-xs text-ink-400">{formatDate(post.createdAt)}</p>
          </div>
        </div>

        <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink-800 dark:text-ink-100">
          {post.description}
        </p>

        {post.image && (
          <div className="mt-4 overflow-hidden rounded-xl">
            <img src={post.image} alt="Post attachment" className="w-full object-cover" />
          </div>
        )}

        <div className="mt-4 border-t border-ink-100 pt-3 dark:border-ink-800">
          <PostActions post={post} likeCount={likeCount} commentCount={commentCount} />
        </div>

        <CommentSection postId={post.id} />
      </article>
    </div>
  )
}
