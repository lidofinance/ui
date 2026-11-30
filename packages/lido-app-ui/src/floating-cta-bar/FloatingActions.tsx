import { forwardRef } from 'react'

import cn from 'classnames'

import { IconButton } from '../icon-button'
import { mergeResponsive, responsiveVars } from '../utils'
import styles from './FloatingCtaBar.module.css'
import type { FloatingActionsProps } from './types'

/** Internal, not exported from the package: `FloatingCtaBar` with the FAQ button's full `IconButton` props in one object. Shared by `FloatingCtaBar` (flat FAQ props) and the deprecated `Fab` (all `IconButton` props). */
export const FloatingActions = forwardRef<HTMLDivElement, FloatingActionsProps>(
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
    // FAQ-only without a title and action, e.g. for Fab
    const hasCta = showCta && (title != null || action != null)

    return (
      <div
        ref={ref}
        className={cn(styles.root, hasCta && styles.withCta, className)}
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
          {hasCta && (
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

FloatingActions.displayName = 'FloatingActions'
