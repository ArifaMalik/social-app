import clsx from 'clsx'
import { initial, colorForName } from '../../utils/helpers'

const SIZES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-base',
  lg: 'w-20 h-20 text-2xl',
}

export default function Avatar({ src, name = '', size = 'md', className }) {
  const sizeClass = SIZES[size] || SIZES.md

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx(sizeClass, 'rounded-full object-cover flex-shrink-0', className)}
      />
    )
  }

  return (
    <div
      className={clsx(
        sizeClass,
        colorForName(name),
        'rounded-full flex-shrink-0 flex items-center justify-center font-display font-semibold text-white',
        className
      )}
    >
      {initial(name)}
    </div>
  )
}
