import type { ElementType, HTMLAttributes, ReactNode } from 'react'

import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import { InfoTooltip } from '../info-tooltip'
import { Skeleton } from '../skeleton'

import styles from './StatItem.module.css'

export type StatItemAlign = 'left' | 'center'

export type StatItemSize = 'default' | 'small' | 'xsmall'

export type StatItemDataTestId = {
  root?: string
  label?: string
  icon?: string
  value?: string
  subValue?: string
  description?: string
  info?: string
  infoContent?: string
}

type StatItemOwnProps = {
  children?: never
  label: ReactNode
  value: ReactNode
  /** 24×24 glyph before the label (20×20 for `size='xsmall'`). */
  titleIcon?: ReactNode
  /** Tooltip content, shown as an info icon after the label. */
  info?: ReactNode
  /** Token glyph next to the value. */
  icon?: ReactNode
  /** Small secondary line, inline for `align='left'`, below the value for `align='center'`. */
  subValue?: ReactNode
  /** Muted caption at the bottom. */
  description?: ReactNode
  align?: StatItemAlign
  /** Steps label/value type down; `small`/`xsmall` also mute `subValue`; `xsmall` shrinks icon slots to 20×20. */
  size?: StatItemSize
  /** Swaps the value for a skeleton and marks the item busy. */
  loading?: boolean
  dataTestId?: StatItemDataTestId
}

type StatItemImplProps = Omit<
  HTMLAttributes<HTMLElement>,
  keyof StatItemOwnProps
> &
  StatItemOwnProps & { as?: ElementType }

export type StatItemProps<E extends ElementType = never> = [E] extends [never]
  ? StatItemImplProps
  : PolymorphicProps<E, StatItemOwnProps>

/** Label-over-value metric; compose several in a `Grid` or `Stack` for a stats row. */
export const StatItem = polymorphic<'div', StatItemOwnProps>(
  'StatItem',
  (
    {
      as: Tag = 'div',
      label,
      value,
      titleIcon,
      info,
      icon,
      subValue,
      description,
      align = 'center',
      size = 'default',
      loading = false,
      className,
      dataTestId,
      ...rest
    }: StatItemImplProps,
    ref,
  ) => (
    <Tag
      ref={ref}
      className={cn(
        styles.item,
        styles[align],
        size !== 'default' && styles[size],
        className,
      )}
      data-testid={dataTestId?.root}
      aria-busy={loading || undefined}
      {...rest}
    >
      <div className={styles.title}>
        {titleIcon ? (
          <span className={styles.titleIcon} aria-hidden='true'>
            {titleIcon}
          </span>
        ) : null}
        <div className={styles.label} data-testid={dataTestId?.label}>
          {label}
        </div>
        {info ? (
          <InfoTooltip
            content={info}
            dataTestId={{
              root: dataTestId?.info,
              content: dataTestId?.infoContent,
            }}
          />
        ) : null}
      </div>
      <div className={styles.valueRow}>
        <div className={styles.value} data-testid={dataTestId?.value}>
          {loading ? (
            <Skeleton
              variant='text'
              width='4em'
              className={styles.valueSkeleton}
            />
          ) : (
            value
          )}
        </div>
        {icon != null ? (
          <span
            className={styles.icon}
            aria-hidden='true'
            data-testid={dataTestId?.icon}
          >
            {icon}
          </span>
        ) : null}
        {align === 'left' && subValue != null ? (
          <div className={styles.subValue} data-testid={dataTestId?.subValue}>
            {subValue}
          </div>
        ) : null}
      </div>
      {align === 'center' && subValue != null ? (
        <div className={styles.subValue} data-testid={dataTestId?.subValue}>
          {subValue}
        </div>
      ) : null}
      {description != null ? (
        <div
          className={styles.description}
          data-testid={dataTestId?.description}
        >
          {description}
        </div>
      ) : null}
    </Tag>
  ),
)
