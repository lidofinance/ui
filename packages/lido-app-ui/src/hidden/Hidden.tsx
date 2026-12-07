import type { ElementType, HTMLAttributes } from 'react'

import cn from 'classnames'

import {
  capitalize,
  polymorphic,
  type Breakpoint,
  type PolymorphicProps,
} from '../utils'
import styles from './Hidden.module.css'

export type HiddenDataTestId = { root?: string }

type HiddenOwnProps = {
  /** Hides at this breakpoint's width and below. */
  below?: Breakpoint
  /** Hides above this breakpoint's width. */
  above?: Breakpoint
  dataTestId?: HiddenDataTestId
}

type HiddenImplProps = Omit<HTMLAttributes<HTMLElement>, keyof HiddenOwnProps> &
  HiddenOwnProps & { as?: ElementType }

export type HiddenProps<E extends ElementType = never> = [E] extends [never]
  ? HiddenImplProps
  : PolymorphicProps<E, HiddenOwnProps>

/** CSS-only responsive visibility, safe for SSR. Wrapper is a `span` (valid inside text); use `as='div'` around block content. Wrapper is `display: contents` while visible, so use non-semantic tags (span/div): semantic elements (li, a, button, headings) lose their role in some browsers. Inside a `<p>` (Typography `body`, `description`...) children must be phrasing content too: a block child closes the paragraph in server HTML and breaks hydration. */
export const Hidden = polymorphic<'span', HiddenOwnProps>(
  'Hidden',
  (
    {
      as: Tag = 'span',
      below,
      above,
      className,
      dataTestId,
      ...rest
    }: HiddenImplProps,
    ref,
  ) => (
    <Tag
      ref={ref}
      className={cn(
        styles.root,
        below && styles[`below${capitalize(below)}`],
        above && styles[`above${capitalize(above)}`],
        className,
      )}
      data-testid={dataTestId?.root}
      {...rest}
    />
  ),
)
