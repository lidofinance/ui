import cn from 'classnames'
import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Badge.module.css'

export type BadgeVariant =
  | 'default'
  | 'info'
  | 'success'
  | 'active'
  | 'warning'
  | 'error'

export type BadgeDataTestId = {
  root?: string
  icon?: string
}

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Optional glyph before the label. Omitted entirely when not passed. */
  icon?: ReactNode
  /** Colour scheme: neutral `default` or a tinted status. Defaults to `default`. */
  variant?: BadgeVariant
  dataTestId?: BadgeDataTestId
}

/** Bordered pill for a single trust/verification marker (audited, verified). */
export const Badge = ({
  icon,
  variant = 'default',
  className,
  children,
  dataTestId,
  ...rest
}: BadgeProps) => (
  <span
    className={cn(styles.badge, styles[variant], className)}
    data-testid={dataTestId?.root}
    {...rest}
  >
    {icon && (
      <span
        className={styles.icon}
        aria-hidden='true'
        data-testid={dataTestId?.icon}
      >
        {icon}
      </span>
    )}
    <span className={styles.label}>{children}</span>
  </span>
)
