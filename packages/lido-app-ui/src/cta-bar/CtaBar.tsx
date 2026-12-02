import { forwardRef } from 'react'

import cn from 'classnames'

import styles from './CtaBar.module.css'
import type { CtaBarProps } from './types'

export type { CtaBarDataTestId, CtaBarProps } from './types'

/** Rounded surface bar with a title, a muted detail and a primary action, up to 400px wide. Only for the `bar` slot of `FloatingActions`; not meant for the page flow. */
export const CtaBar = forwardRef<HTMLDivElement, CtaBarProps>(
  ({ title, detail, action, className, dataTestId, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(styles.root, className)}
      data-testid={dataTestId?.root}
      {...rest}
    >
      <div className={styles.content}>
        <span className={styles.title} data-testid={dataTestId?.title}>
          {title}
        </span>
        {detail != null && (
          <span className={styles.detail} data-testid={dataTestId?.detail}>
            {detail}
          </span>
        )}
      </div>
      <div className={styles.action}>{action}</div>
    </div>
  ),
)

CtaBar.displayName = 'CtaBar'
