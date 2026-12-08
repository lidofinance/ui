import { forwardRef, type ElementType, type HTMLAttributes } from 'react'

import cn from 'classnames'

import {
  mergeResponsive,
  responsiveVars,
  spaceToCss,
  type PolymorphicComponent,
  type PolymorphicProps,
  type Responsive,
  type Space,
} from '../utils'
import { alignToCss, type StackAlign } from '../stack/Stack'
import styles from './Grid.module.css'

export type GridAlign = Exclude<StackAlign, 'baseline'>

export type GridDataTestId = { root?: string }

type GridOwnProps = {
  /** Per-breakpoint, desktop-first (see breakpointWidths); breakpoint keys follow the viewport width. A number makes equal columns; a string is used as raw `grid-template-columns`. */
  columns?: Responsive<number | string>
  /** Auto-fit columns of at least this width (number = px). Responds to the Grid's own width, not the viewport; prefer it inside cards, panels and modals. Takes precedence over `columns`. */
  minItemWidth?: number | string
  /** Allowed column counts for `minItemWidth` (ignored without it): the largest one whose items stay at least that wide on the Grid's own width; 1 is always allowed. */
  columnSteps?: number[]
  /** 1px lines centred in the gaps between neighbours; set gaps via props. Clips anything further than half a gap outside the Grid, so edge focus rings are cut with gaps under 10px. Children that clip overflow (`Card`), use `::before`/`::after` or are `display: contents` (`Hidden`) need a `GridItem` wrapper. */
  dividers?: boolean
  /** Gap from the spacing scale in px. Per-breakpoint, desktop-first (see breakpointWidths). */
  gap?: Responsive<Space>
  /** Overrides `gap` for rows, merged per breakpoint key: keys you omit keep `gap`'s value. `16` and `{ base: 16 }` are the same. */
  rowGap?: Responsive<Space>
  /** Overrides `gap` for columns, merged per breakpoint key: keys you omit keep `gap`'s value. `16` and `{ base: 16 }` are the same. */
  columnGap?: Responsive<Space>
  /** Cross-axis alignment of items. Per-breakpoint, desktop-first (see breakpointWidths). */
  align?: Responsive<GridAlign | 'baseline'>
  dataTestId?: GridDataTestId
}

type GridImplProps = HTMLAttributes<HTMLElement> &
  GridOwnProps & { as?: ElementType }

export type GridProps<E extends ElementType = never> = [E] extends [never]
  ? GridImplProps
  : PolymorphicProps<E, GridOwnProps>

const columnsToCss = (columns: number | string) =>
  typeof columns === 'number' ? `repeat(${columns}, minmax(0, 1fr))` : columns

const columnGapVar = 'var(--local-grid-column-gap)'

const stepBasis = (steps: number[], minWidth: string) => {
  // The 9999 factor makes a container narrower than the threshold demand a huge minimum, so that step is rejected.
  const terms = steps.map(
    (n) =>
      `max((100% - ${n - 1} * ${columnGapVar}) / ${n}, (${n} * ${minWidth} + ${n - 1} * ${columnGapVar} - 100%) * 9999)`,
  )
  return `min(100%, ${terms.join(', ')})`
}

/** CSS grid container; `columns`, `gap` and `align` take a value or a desktop-first per-breakpoint object like `{ base: 4, mdDown: 2 }`. Use `minItemWidth` to adapt to the container width instead of the viewport. */
export const Grid = forwardRef<HTMLElement, GridImplProps>(
  (
    {
      as: Component = 'div',
      columns,
      minItemWidth,
      columnSteps,
      dividers,
      gap,
      rowGap,
      columnGap,
      align,
      className,
      style,
      dataTestId,
      ...rest
    },
    ref,
  ) => {
    let template = columns
    if (minItemWidth !== undefined) {
      const minWidth =
        typeof minItemWidth === 'number' ? `${minItemWidth}px` : minItemWidth
      const steps = columnSteps?.filter((n) => Number.isInteger(n) && n >= 2)
      const basis = steps?.length
        ? stepBasis(steps, minWidth)
        : `min(${minWidth}, 100%)`
      template = `repeat(auto-fit, minmax(${basis}, 1fr))`
    }

    const vars = {
      ...responsiveVars('columns', template, columnsToCss),
      ...responsiveVars('rowGap', mergeResponsive(gap, rowGap), spaceToCss),
      ...responsiveVars(
        'columnGap',
        mergeResponsive(gap, columnGap),
        spaceToCss,
      ),
      ...responsiveVars('align', align, alignToCss),
    }

    return (
      <Component
        ref={ref}
        className={cn(styles.root, dividers && styles.dividers, className)}
        style={{ ...vars, ...style }}
        data-testid={dataTestId?.root}
        {...rest}
      />
    )
  },
) as PolymorphicComponent<'div', GridOwnProps>

Grid.displayName = 'Grid'
