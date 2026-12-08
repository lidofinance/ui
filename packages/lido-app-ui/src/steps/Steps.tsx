import {
  forwardRef,
  useId,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react'

import cn from 'classnames'

import {
  useEdgeFade,
  useIsomorphicLayoutEffect,
  useResizeObserver,
  useScrollableRegion,
} from '../hooks'
import { IconCheck } from '../icons'
import { scrollIntoCenter } from '../utils/dom'
import styles from './Steps.module.css'

export type StepsStep = {
  label: ReactNode
}

export type StepsOrientation = 'auto' | 'horizontal' | 'vertical'

export type StepsDataTestId = { root?: string }

export type StepsLabels = {
  /** Screen-reader text after completed step labels. */
  completed?: string
}

const DEFAULT_LABELS: Required<StepsLabels> = { completed: '(completed)' }

export type StepsProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  steps: StepsStep[]
  /** Zero-based index of the active step; earlier steps render as done. */
  current: number
  /** Makes completed steps buttons; current and upcoming steps never are. */
  onStepClick?: (index: number) => void
  /** `auto` picks row or column from the container width. */
  orientation?: StepsOrientation
  /** Built-in texts, for i18n. */
  labels?: StepsLabels
  dataTestId?: StepsDataTestId
}

type Status = 'done' | 'current' | 'upcoming'

const isVisibleRow = (list: HTMLElement) =>
  list.clientWidth > 0 && getComputedStyle(list).flexDirection !== 'column'

/** Wizard progress list; row when the container fits all steps, column otherwise; an overflowing row scrolls with an edge fade. */
export const Steps = forwardRef<HTMLDivElement, StepsProps>(
  (
    {
      steps,
      current,
      onStepClick,
      orientation = 'auto',
      labels,
      className,
      dataTestId,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledby,
      ...rest
    },
    ref,
  ) => {
    const baseId = useId()
    const listRef = useRef<HTMLOListElement>(null)

    const { sync } = useEdgeFade(listRef)
    const listTabIndex = useScrollableRegion(listRef)

    useIsomorphicLayoutEffect(sync, [steps, current, sync])

    const isRowRef = useRef(false)

    const centerCurrent = (list: HTMLOListElement) => {
      isRowRef.current = isVisibleRow(list)
      if (!isRowRef.current) return
      const item = list.children[Math.min(current, steps.length - 1)]
      scrollIntoCenter(list, item?.firstElementChild as HTMLElement | null)
    }

    useIsomorphicLayoutEffect(() => {
      if (listRef.current) centerCurrent(listRef.current)
    }, [current, steps.length])

    // Re-center only when the list becomes a visible row, so manual scrolling sticks.
    useResizeObserver(listRef, () => {
      const list = listRef.current
      if (!list) return
      if (isRowRef.current) isRowRef.current = isVisibleRow(list)
      else centerCurrent(list)
    })

    return (
      <div
        ref={ref}
        className={cn(styles.root, className)}
        data-testid={dataTestId?.root}
        {...rest}
      >
        <ol
          ref={listRef}
          className={styles.list}
          tabIndex={listTabIndex}
          data-orientation={orientation}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          // Row threshold scales with step count (capped at 6).
          data-count={Math.min(steps.length, 6)}
        >
          {steps.map((step, index) => {
            const status: Status =
              index < current
                ? 'done'
                : index === current
                  ? 'current'
                  : 'upcoming'

            const labelId = `${baseId}-${index}`
            const hasHit = status === 'done' && onStepClick != null

            return (
              <li
                key={index}
                className={styles.step}
                aria-current={status === 'current' ? 'step' : undefined}
              >
                <span className={styles.item}>
                  <span
                    className={cn(styles.circle, styles[status])}
                    data-status={status}
                    aria-hidden={hasHit ? 'true' : undefined}
                  >
                    <span
                      className={styles.digit}
                      aria-hidden={status === 'done' ? 'true' : undefined}
                    >
                      {index + 1}
                    </span>
                    <IconCheck
                      aria-hidden='true'
                      className={styles.checkIcon}
                    />
                  </span>
                  <span
                    id={labelId}
                    className={cn(styles.label, styles[status])}
                    aria-hidden={hasHit ? 'true' : undefined}
                  >
                    {step.label}
                    {status === 'done' && (
                      <span className={styles.visuallyHidden}>
                        {' '}
                        {labels?.completed ?? DEFAULT_LABELS.completed}
                      </span>
                    )}
                  </span>
                  {hasHit ? (
                    <button
                      type='button'
                      className={styles.hit}
                      aria-labelledby={labelId}
                      onClick={() => onStepClick?.(index)}
                    />
                  ) : null}
                </span>
                {index < steps.length - 1 ? (
                  <span
                    className={cn(
                      styles.connector,
                      index < current && styles.connectorFilled,
                    )}
                    aria-hidden='true'
                  />
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    )
  },
)

Steps.displayName = 'Steps'
