import type { ElementType, HTMLAttributes, ReactNode } from 'react'

import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import styles from './DataList.module.css'

export type DataListDataTestId = {
  root?: string
}

type DataListOwnProps = {
  children: ReactNode
  divided?: boolean
  /** Drops the 16px padding so rows align with surrounding content. */
  flush?: boolean
  dataTestId?: DataListDataTestId
}

type DataListImplProps = Omit<
  HTMLAttributes<HTMLElement>,
  keyof DataListOwnProps
> &
  DataListOwnProps & { as?: ElementType }

export type DataListProps<E extends ElementType = never> = [E] extends [never]
  ? DataListImplProps
  : PolymorphicProps<E, DataListOwnProps>

/** Spacing wrapper for label-left, value-right transaction details; put `DataListRow`s inside. */
export const DataList = polymorphic<'div', DataListOwnProps>(
  'DataList',
  (
    {
      as: Tag = 'div',
      children,
      className,
      divided = false,
      flush = false,
      dataTestId,
      ...rest
    }: DataListImplProps,
    ref,
  ) => (
    <Tag
      ref={ref}
      className={cn(
        styles.card,
        divided && styles.divided,
        flush && styles.flush,
        className,
      )}
      data-testid={dataTestId?.root}
      {...rest}
    >
      {children}
    </Tag>
  ),
)
