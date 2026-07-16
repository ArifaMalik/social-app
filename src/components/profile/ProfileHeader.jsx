import { Link } from 'react-router-dom'
import { formatJoinDate } from '../../utils/helpers'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'

export default function ProfileHeader({ user, isOwner }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card dark:border-ink-800 dark:bg-ink-900">
      <div
        className="h-40 w-full sm:h-56"
        style={
          user.coverImage
            ? { backgroundImage: `url(${user.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background: 'linear-gradient(135deg, #5b4fe8 0%, #fb4530 100%)' }
        }
      />
      <div className="px-6 pb-6">
        <div className="-mt-10 flex items-end justify-between">
          <Avatar
            src={user.avatar}
            name={user.name}
            size="lg"
            className="border-4 border-white dark:border-ink-900"
          />
          {isOwner && (
            <Link to="/dashboard/settings" className="mb-1">
              <Button variant="secondary" size="sm">
                Edit Profile
              </Button>
            </Link>
          )}
        </div>

        <h1 className="mt-3 text-xl font-semibold text-ink-900 dark:text-ink-50">{user.name}</h1>
        {user.bio && <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{user.bio}</p>}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-400">
          {user.location && <span>📍 {user.location}</span>}
          <span>📅 Joined {formatJoinDate(user.joinedAt)}</span>
        </div>
      </div>
    </div>
  )
}
