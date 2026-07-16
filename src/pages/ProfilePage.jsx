import { useParams, Navigate } from 'react-router-dom'
import { storage } from '../utils/storage'
import { useAuth } from '../hooks/useAuth'
import { usePosts } from '../hooks/usePosts'
import ProfileHeader from '../components/profile/ProfileHeader'
import PostCard from '../components/post/PostCard'

export default function ProfilePage() {
  const { userId } = useParams()
  const { currentUser } = useAuth()
  const { getPublicPostsByAuthor } = usePosts()

  const user = storage.getUsers().find((u) => u.id === userId)

  if (!user) {
    return <Navigate to="/404" replace />
  }

  const isOwner = currentUser?.id === user.id
  const posts = getPublicPostsByAuthor(user.id)

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <ProfileHeader user={user} isOwner={isOwner} />

      <div className="mt-6 flex flex-col gap-4">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 py-16 text-center dark:border-ink-700">
            <p className="text-ink-500 dark:text-ink-400">No public posts yet</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  )
}
