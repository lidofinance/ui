import type { ElementType, HTMLAttributes } from 'react'

import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import styles from './Typography.module.css'

export const typographyColors = [
  'default',
  'secondary',
  'tertiary',
  'neutral',
  'active',
  'success',
  'warning',
  'error',
  'info',
  'inverse',
  'disabled',
] as const

export type TypographyColor = (typeof typographyColors)[number]

export const typographyWeights = [
  'thin',
  'regular',
  'medium',
  'semibold',
  'bold',
] as const

export type TypographyWeight = (typeof typographyWeights)[number]

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'amount'
  | 'bodyLarge'
  | 'body'
  | 'description'
  | 'caption'
  | 'inherit'

/** @deprecated `richInput` → `amount`, `groupName` → `caption` */
type DeprecatedTypographyVariant = 'richInput' | 'groupName'

export type TypographyDataTestId = {
  root?: string
}

type TypographyOwnProps = {
  /** Type style; also decides the default tag. `inherit` keeps the parent's font and only applies color/weight. */
  variant?: TypographyVariant | DeprecatedTypographyVariant
  /** Overrides the variant's font weight. */
  weight?: TypographyWeight
  /** Text color token; omit to inherit. */
  color?: TypographyColor
  /** Single line with an ellipsis on overflow. */
  truncate?: boolean
  dataTestId?: TypographyDataTestId
}

type TypographyImplProps = Omit<
  HTMLAttributes<HTMLElement>,
  keyof TypographyOwnProps
> &
  TypographyOwnProps & {
    /** Overrides the rendered tag or component without changing the style. */
    as?: ElementType
  }

export type TypographyProps<E extends ElementType = never> = [E] extends [never]
  ? TypographyImplProps
  : PolymorphicProps<E, TypographyOwnProps>

const resolveVariant = (
  variant: TypographyVariant | DeprecatedTypographyVariant,
): TypographyVariant =>
  variant === 'richInput'
    ? 'amount'
    : variant === 'groupName'
      ? 'caption'
      : variant

const variantTag: Record<TypographyVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  amount: 'p',
  bodyLarge: 'p',
  body: 'p',
  description: 'p',
  caption: 'p',
  inherit: 'span',
}

/** Typed text in Manrope; use the shortcuts (`H1`, `Body`, ...) in app code and `Typography` when the variant is dynamic. The same styles ship as PostCSS mixins from `@lidofinance/lido-app-ui/styles`. */
export const Typography = polymorphic<'p', TypographyOwnProps>(
  'Typography',
  (
    {
      variant = 'body',
      weight,
      color,
      truncate = false,
      as,
      className,
      children,
      dataTestId,
      ...rest
    }: TypographyImplProps,
    ref,
  ) => {
    const resolved = resolveVariant(variant)
    const Component = as ?? variantTag[resolved]

    return (
      <Component
        ref={ref}
        className={cn(
          styles.root,
          styles[resolved],
          color && styles[`color-${color}`],
          weight && styles[`weight-${weight}`],
          truncate && styles.truncate,
          className,
        )}
        data-testid={dataTestId?.root}
        {...rest}
      >
        {children}
      </Component>
    )
  },
)

type ShortcutOwnProps = Omit<TypographyOwnProps, 'variant'>

const shortcut = <D extends ElementType>(
  name: string,
  variant: TypographyVariant,
) =>
  polymorphic<D, ShortcutOwnProps>(name, (props, ref) => (
    <Typography {...props} ref={ref} variant={variant} />
  ))

export const H1 = shortcut<'h1'>('H1', 'h1')

export const H2 = shortcut<'h2'>('H2', 'h2')

export const H3 = shortcut<'h3'>('H3', 'h3')

export const BodyLarge = shortcut<'p'>('BodyLarge', 'bodyLarge')

export const Body = shortcut<'p'>('Body', 'body')

export const Description = shortcut<'p'>('Description', 'description')

/** Uppercase 12px overline; for plain 12px secondary text use `Description` with `color='secondary'`. */
export const Caption = shortcut<'p'>('Caption', 'caption')

/** @deprecated use Caption */
export const GroupName = Caption
