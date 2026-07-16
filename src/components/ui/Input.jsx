import { forwardRef } from 'react'
import clsx from 'clsx'

const Input = forwardRef(function Input(
  { label, error, placeholder, type = 'text', textarea = false, className, ...rest },
  ref
) {
  const Component = textarea ? 'textarea' : 'input'

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-ink-700 dark:text-ink-200">{label}</label>
      )}
      <Component
        ref={ref}
        type={textarea ? undefined : type}
        placeholder={placeholder}
        className={clsx(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400',
          'transition-colors focus:border-brand-500 focus:ring-1 focus:ring-brand-500',
          'dark:bg-ink-900 dark:text-ink-50 dark:placeholder:text-ink-500',
          error ? 'border-coral-400' : 'border-ink-200 dark:border-ink-700',
          textarea && 'min-h-[100px] resize-y',
          className
        )}
        {...rest}
      />
      {error && <p className="text-xs font-medium text-coral-600">{error}</p>}
    </div>
  )
})

export default Input
