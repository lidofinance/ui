import type { CSSProperties, HTMLAttributes } from 'react'

import cn from 'classnames'

import {
  responsiveVars,
  spaceToCss,
  type Responsive,
  type Space,
} from '../utils'
import styles from './PageContent.module.css'

export type PageContentVariant = 'default' | 'narrow'

export type PageContentProps = HTMLAttributes<HTMLDivElement> & {
  variant?: PageContentVariant
  /** Content width cap in px, gutters excluded; overrides the cap set by `variant`. */
  maxWidth?: number
  /** Gap between children from the spacing scale in px (52 when omitted). Per-breakpoint, desktop-first (see breakpointWidths). */
  gap?: Responsive<Space>
  /** Top padding from the spacing scale in px (24 when omitted). Per-breakpoint, desktop-first (see breakpointWidths). */
  paddingTop?: Responsive<Space>
}

export const PageContent = ({
  variant = 'default',
  maxWidth,
  gap,
  paddingTop,
  className,
  style,
  ...rest
}: PageContentProps) => (
  <div
    className={cn(styles.root, styles[variant], className)}
    style={{
      ...(maxWidth === undefined
        ? {}
        : ({ '--local-max': `${maxWidth}px` } as CSSProperties)),
      ...responsiveVars('contentGap', gap, spaceToCss),
      ...responsiveVars('contentPaddingTop', paddingTop, spaceToCss),
      ...style,
    }}
    {...rest}
  />
)
