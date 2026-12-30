import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type TagButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & { children: ReactNode }

/** The main call to action in every chapter, shaped like a gift tag. */
export function TagButton({ children, className = '', ...props }: TagButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3, rotate: -1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      className={`group relative inline-flex min-h-14 items-center py-3 pr-8 pl-14 text-lg font-bold text-navy drop-shadow-[0_6px_22px_#fbbf2466] ${className}`}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-r-2xl bg-linear-to-b from-[#fdd45c] to-gold transition group-hover:brightness-105 [clip-path:polygon(1.4rem_0,100%_0,100%_100%,1.4rem_100%,0_50%)]"
      />
      <span aria-hidden className="absolute left-6 size-3 rounded-full bg-navy shadow-[inset_0_0_0_2px_#b7791f]" />
      <span className="relative">{children}</span>
    </motion.button>
  )
}
