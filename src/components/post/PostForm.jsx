import { useState } from 'react'
import { useForm } from 'react-hook-form'
import clsx from 'clsx'
import { fileToBase64 } from '../../utils/helpers'
import Input from '../ui/Input'
import Button from '../ui/Button'

const MAX_CHARS = 500

export default function PostForm({ initialValues, onSaveDraft, onPublish, submitting }) {
  const [image, setImage] = useState(initialValues?.image || null)
  const [isPublic, setIsPublic] = useState(initialValues?.isPublic ?? true)
  const [pendingAction, setPendingAction] = useState(null) // 'draft' | 'publish'

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { description: initialValues?.description || '' },
  })

  const description = watch('description') || ''
  const charCount = description.length

  async function handleImageChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const base64 = await fileToBase64(file)
    setImage(base64)
  }

  function clearImage() {
    setImage(null)
  }

  function submitAs(action) {
    return handleSubmit((data) => {
      setPendingAction(action)
      const payload = { description: data.description, image, isPublic }
      if (action === 'draft') {
        onSaveDraft(payload)
      } else {
        onPublish(payload)
      }
    })
  }

  const counterColor =
    charCount >= 480 ? 'text-coral-600' : charCount >= 400 ? 'text-amber-600' : 'text-ink-400'

  return (
    <form className="flex flex-col gap-5">
      <div>
        <Input
          textarea
          label="Description"
          placeholder="What's on your mind?"
          error={errors.description?.message}
          {...register('description', {
            required: 'Description is required',
            minLength: { value: 10, message: 'Description must be at least 10 characters' },
            maxLength: { value: MAX_CHARS, message: `Description cannot exceed ${MAX_CHARS} characters` },
          })}
        />
        <p className={clsx('mt-1 text-right text-xs font-medium', counterColor)}>
          {charCount} / {MAX_CHARS} characters
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-ink-700 dark:text-ink-200">Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="text-sm text-ink-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100 dark:text-ink-300"
        />
        {image && (
          <div className="relative mt-2 w-fit">
            <img src={image} alt="Preview" className="max-h-64 rounded-xl border border-ink-200 dark:border-ink-700" />
            <button
              type="button"
              onClick={clearImage}
              className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white shadow"
              aria-label="Remove image"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-ink-700 dark:text-ink-200">Visibility</label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setIsPublic(true)}
            className={clsx(
              'flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition',
              isPublic
                ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                : 'border-ink-200 text-ink-500 dark:border-ink-700'
            )}
          >
            🌐 Public
          </button>
          <button
            type="button"
            onClick={() => setIsPublic(false)}
            className={clsx(
              'flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition',
              !isPublic
                ? 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                : 'border-ink-200 text-ink-500 dark:border-ink-700'
            )}
          >
            🔒 Private
          </button>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          onClick={submitAs('draft')}
          isLoading={submitting && pendingAction === 'draft'}
          disabled={charCount > MAX_CHARS}
        >
          Save as Draft
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={submitAs('publish')}
          isLoading={submitting && pendingAction === 'publish'}
          disabled={charCount > MAX_CHARS}
        >
          Publish
        </Button>
      </div>
    </form>
  )
}
