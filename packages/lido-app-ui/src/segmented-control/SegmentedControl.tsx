import {
  forwardRef,
  useImperativeHandle,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'

import cn from 'classnames'

import { Segment, type SegmentDataTestId } from './Segment'
import { useRovingTabs, useSelectionIndicator } from '../hooks'
import styles from './SegmentedControl.module.css'

export type SegmentedControlDataTestId = {
  root?: string
}

export type SegmentItem = {
  value: string
  label: ReactNode
  disabled?: boolean
  dataTestId?: SegmentDataTestId
}

export type SegmentedControlProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'onChange'
> & {
  items: SegmentItem[]
  value: string
  onChange: (value: string) => void
  /** `ghost` drops the track background and border. */
  variant?: 'default' | 'ghost'
  dataTestId?: SegmentedControlDataTestId
}

/** Controlled segmented control (e.g. Supply / Withdraw / Borrow); the pill is measured from the active segment, so labels of any length fit. The ref points to the current tab stop (selected or first enabled tab). */
export const SegmentedControl = forwardRef<
  HTMLButtonElement,
  SegmentedControlProps
>(
  (
    {
      items,
      value,
      onChange,
      variant = 'default',
      className,
      dataTestId,
      onKeyDown,
      ...rest
    },
    ref,
  ) => {
    const { containerRef, activeRef, indicatorRef } = useSelectionIndicator(
      'both',
      value,
      [items],
    )
    const roving = useRovingTabs(
      containerRef,
      items,
      value,
      onChange,
      onKeyDown,
    )

    useImperativeHandle(
      ref,
      () =>
        containerRef.current?.querySelector<HTMLButtonElement>(
          '[role=tab][tabindex="0"]',
        ) as HTMLButtonElement,
    )

    return (
      // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- focus lives on the roving tabs
      <div
        ref={containerRef}
        role='tablist'
        className={cn(
          styles.segmentedControl,
          variant === 'ghost' && styles.ghost,
          className,
        )}
        data-testid={dataTestId?.root}
        {...rest}
        onKeyDown={roving.onKeyDown}
      >
        <div
          ref={indicatorRef}
          aria-hidden='true'
          className={styles.selection}
        />
        {items.map((item) => {
          const active = item.value === value
          return (
            <Segment
              key={item.value}
              ref={active ? activeRef : undefined}
              active={active}
              disabled={item.disabled}
              tabIndex={roving.getTabIndex(item.value)}
              dataTestId={item.dataTestId}
              onClick={() => {
                if (item.value !== value) onChange(item.value)
              }}
            >
              {item.label}
            </Segment>
          )
        })}
      </div>
    )
  },
)

SegmentedControl.displayName = 'SegmentedControl'
