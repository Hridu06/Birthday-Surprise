import type { ComponentProps } from 'react'

/** A secondary action that never competes with the gift tag. */
export function QuietButton({ className = '', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-snow/30 px-6 font-semibold text-snow transition hover:border-snow/70 hover:bg-snow/10 active:scale-95 disabled:opacity-35 ${className}`}
      {...props}
    />
  )
}
