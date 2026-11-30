import { forwardRef } from 'react'

import cn from 'classnames'

import { IconButton } from '../icon-button'
import { mergeResponsive, responsiveVars } from '../utils'
import styles from './FloatingCtaBar.module.css'
import type { FloatingCtaBarProps } from './types'

export type {
  FloatingCtaBarDataTestId,
  FloatingCtaBarFaqProps,
  FloatingCtaBarProps,
} from './types'

/** Floating bar with a title, a muted detail and a primary action, plus the FAQ button at the bottom right; stops above the Footer like `Fab`. Render it in `Layout`/`SidebarInset` between `Main` and `Footer`. */
export const FloatingCtaBar = forwardRef<HTMLDivElement, FloatingCtaBarProps>(
  (
    {
      title,
      detail,
      action,
      faq,
      showCta = true,
      bottomOffset,
      mobileBottomOffset,
      className,
      style,
      dataTestId,
      ...rest
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(styles.root, showCta && styles.withCta, className)}
        style={{
          ...responsiveVars(
            'bottomOffset',
            mergeResponsive(
              bottomOffset,
              mobileBottomOffset === undefined
                ? undefined
                : { smDown: mobileBottomOffset },
            ),
            (value) => `${value}px`,
          ),
          ...style,
        }}
        data-testid={dataTestId?.root}
        {...rest}
      >
        <div className={styles.actions}>
          {showCta && (
            <div className={styles.cta}>
              <div className={styles.bar} data-testid={dataTestId?.bar}>
                <div className={styles.content}>
                  <span
                    className={styles.title}
                    data-testid={dataTestId?.title}
                  >
                    {title}
                  </span>
                  {detail != null && (
                    <span
                      className={styles.detail}
                      data-testid={dataTestId?.detail}
                    >
                      {detail}
                    </span>
                  )}
                </div>
                <div className={styles.action}>{action}</div>
              </div>
            </div>
          )}
          <IconButton
            variant='surface'
            {...faq}
            className={cn(styles.faq, faq.className)}
          />
        </div>
      </div>
    )
  },
)

FloatingCtaBar.displayName = 'FloatingCtaBar'
