import { useState } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'
import PostForm from '../../components/post/PostForm'

export default function EditPost() {
  const { postId } = useParams()
  const { currentUser } = useAuth()
  const { getPostById, updatePost } = usePosts()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)

  const post = getPostById(postId)

  if (!post || post.authorId !== currentUser.id) {
    return <Navigate to="/dashboard/posts" replace />
  }

  function handleSaveDraft(data) {
    setSubmitting(true)
    updatePost(post.id, { ...data, isDraft: true })
    setSubmitting(false)
    navigate('/dashboard/posts')
  }

  function handlePublish(data) {
    setSubmitting(true)
    updatePost(post.id, { ...data, isDraft: false })
    setSubmitting(false)
    navigate('/')
  }

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-ink-900 dark:text-ink-50">Edit Post</h1>

      <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card dark:border-ink-800 dark:bg-ink-900">
        <PostForm
          initialValues={{ description: post.description, image: post.image, isPublic: post.isPublic }}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
          submitting={submitting}
        />
      </div>
    </div>
  )
}
