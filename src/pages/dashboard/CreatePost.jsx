import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { usePosts } from '../../hooks/usePosts'
import PostForm from '../../components/post/PostForm'

export default function CreatePost() {
  const { currentUser } = useAuth()
  const { createPost } = usePosts()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [draftMessage, setDraftMessage] = useState('')
  const [formKey, setFormKey] = useState(0)

  function handleSaveDraft(data) {
    setSubmitting(true)
    createPost({ authorId: currentUser.id, ...data, isDraft: true })
    setSubmitting(false)
    setDraftMessage('Post saved as draft')
    setFormKey((k) => k + 1) // reset form
  }

  function handlePublish(data) {
    setSubmitting(true)
    createPost({ authorId: currentUser.id, ...data, isDraft: false })
    setSubmitting(false)
    navigate('/')
  }

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-ink-900 dark:text-ink-50">Create Post</h1>

      {draftMessage && (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
          {draftMessage}
        </p>
      )}

      <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card dark:border-ink-800 dark:bg-ink-900">
        <PostForm key={formKey} onSaveDraft={handleSaveDraft} onPublish={handlePublish} submitting={submitting} />
      </div>
    </div>
  )
}
