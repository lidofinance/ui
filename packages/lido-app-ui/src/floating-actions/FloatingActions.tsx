import { forwardRef, useEffect, useState } from 'react'

import cn from 'classnames'

import { responsiveVars } from '../utils'
import styles from './FloatingActions.module.css'
import type { FloatingActionsProps } from './types'

export type { FloatingActionsDataTestId, FloatingActionsProps } from './types'

/** Floating row at the viewport's bottom that stops above the Footer: a bar (`bar`, usually a `CtaBar`; at 1024px and below unless `barOnAllScreens`) centred on the page and a round button (`button`, usually the FAQ opener) at the right. Render it in `Layout`/`SidebarInset` between `Main` and `Footer`. */
export const FloatingActions = forwardRef<HTMLDivElement, FloatingActionsProps>(
  (
    {
      button,
      bar,
      hideBarWhileVisible,
      barOnAllScreens = false,
      bottomOffset,
      className,
      style,
      dataTestId,
      ...rest
    },
    ref,
  ) => {
    // `bar={show && <CtaBar />}` passes false, which counts as no bar
    const hasBar = bar != null && bar !== false
    const hasButton = button != null && button !== false

    // hidden until the observer reports the element off screen, so the bar does not flash on load
    const [targetVisible, setTargetVisible] = useState(true)

    useEffect(() => {
      const target = hideBarWhileVisible?.current
      if (!target || typeof IntersectionObserver === 'undefined') {
        setTargetVisible(false)
        return
      }
      const observer = new IntersectionObserver(([entry]) =>
        setTargetVisible(entry.isIntersecting),
      )
      observer.observe(target)
      return () => observer.disconnect()
    }, [hideBarWhileVisible])

    const barHidden = hideBarWhileVisible != null && targetVisible

    return (
      <div
        ref={ref}
        className={cn(
          styles.root,
          hasBar && hasButton && styles.balanced,
          barOnAllScreens && styles.barOnAllScreens,
          className,
        )}
        style={{
          ...responsiveVars(
            'bottomOffset',
            bottomOffset,
            (value) => `${value}px`,
          ),
          ...style,
        }}
        data-testid={dataTestId?.root}
        {...rest}
      >
        <div className={styles.actions}>
          {hasBar && (
            <div
              className={styles.bar}
              data-state={barHidden ? 'closed' : 'open'}
              aria-hidden={barHidden || undefined}
            >
              {bar}
            </div>
          )}
          {hasButton && <div className={styles.button}>{button}</div>}
        </div>
      </div>
    )
  },
)

FloatingActions.displayName = 'FloatingActions'
