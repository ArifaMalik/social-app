import { useState } from 'react'
import { usePosts } from '../hooks/usePosts'
import PostCard from '../components/post/PostCard'

export default function FeedPage() {
  const { getPublicPosts } = usePosts()
  const [query, setQuery] = useState('')

  const allPosts = getPublicPosts()
  const posts = query.trim()
    ? allPosts.filter((p) => p.description.toLowerCase().includes(query.trim().toLowerCase()))
    : allPosts

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">Feed</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
          What everyone's sharing, newest first.
        </p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search posts..."
        className="mb-6 w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-50"
      />

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 py-16 text-center dark:border-ink-700">
          <p className="text-ink-500 dark:text-ink-400">
            {query.trim() ? `No results found for "${query.trim()}"` : 'No posts yet — be the first to share!'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
