import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../hooks/useAuth'
import { fileToBase64 } from '../../utils/helpers'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'

const MAX_BIO = 150

export default function ProfileSettings() {
  const { currentUser, updateCurrentUser } = useAuth()
  const [avatar, setAvatar] = useState(currentUser.avatar)
  const [successMessage, setSuccessMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: currentUser.name,
      bio: currentUser.bio || '',
      location: currentUser.location || '',
    },
  })

  const bio = watch('bio') || ''

  async function handleAvatarChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const base64 = await fileToBase64(file)
    setAvatar(base64)
  }

  function onSubmit(data) {
    setSubmitting(true)
    updateCurrentUser({ name: data.name, bio: data.bio, location: data.location, avatar })
    setSubmitting(false)
    setSuccessMessage('Profile updated successfully')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-ink-900 dark:text-ink-50">Profile Settings</h1>

      {successMessage && (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
          {successMessage}
        </p>
      )}

      <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card dark:border-ink-800 dark:bg-ink-900">
        <div className="mb-6 flex items-center gap-4">
          <Avatar src={avatar} name={currentUser.name} size="lg" />
          <div>
            <label className="text-sm font-medium text-ink-700 dark:text-ink-200">Avatar</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="mt-1 block text-sm text-ink-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100 dark:text-ink-300"
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Full Name"
            error={errors.name?.message}
            {...register('name', { required: 'Full name is required' })}
          />

          <div>
            <Input
              textarea
              label="Bio"
              placeholder="Tell people about yourself..."
              error={errors.bio?.message}
              {...register('bio', {
                maxLength: { value: MAX_BIO, message: `Bio cannot exceed ${MAX_BIO} characters` },
              })}
            />
            <p className="mt-1 text-right text-xs text-ink-400">
              {bio.length} / {MAX_BIO} characters
            </p>
          </div>

          <Input label="Location" placeholder="City, Country" {...register('location')} />

          <Button type="submit" isLoading={submitting} className="mt-2 self-start">
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  )
}
