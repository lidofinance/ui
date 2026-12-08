import type { ElementType, HTMLAttributes } from 'react'

import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import styles from './VisuallyHidden.module.css'

type VisuallyHiddenImplProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
}

export type VisuallyHiddenProps<E extends ElementType = never> = [E] extends [
  never,
]
  ? VisuallyHiddenImplProps
  : PolymorphicProps<E, object>

/** Hides content visually but keeps it in the accessibility tree. Renders a `span` (valid inside text); use `as='div'` around block content. Content stays in server HTML, so it is safe for SSR. */
export const VisuallyHidden = polymorphic<'span', object>(
  'VisuallyHidden',
  ({ as: Tag = 'span', className, ...rest }: VisuallyHiddenImplProps, ref) => (
    <Tag ref={ref} className={cn(styles.root, className)} {...rest} />
  ),
)
