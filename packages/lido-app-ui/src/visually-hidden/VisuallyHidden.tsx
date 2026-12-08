import { forwardRef, type ElementType, type HTMLAttributes } from 'react'

import cn from 'classnames'

import styles from './VisuallyHidden.module.css'

export type VisuallyHiddenProps = HTMLAttributes<HTMLElement> & {
  /** Wrapper tag; `span` is valid inside text, use `div` around block content. */
  as?: 'span' | 'div'
}

/** Hides content visually but keeps it in the accessibility tree. Content stays in server HTML, so it is safe for SSR. */
export const VisuallyHidden = forwardRef<HTMLElement, VisuallyHiddenProps>(
  ({ as: Tag = 'span' as ElementType, className, ...rest }, ref) => (
    <Tag ref={ref} className={cn(styles.root, className)} {...rest} />
  ),
)

VisuallyHidden.displayName = 'VisuallyHidden'
