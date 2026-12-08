import type { ElementType, HTMLAttributes, ReactNode } from 'react'

import { IconCheck, IconInfo, IconShield, IconWarning } from '../icons'
import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import styles from './MessageBox.module.css'

export type MessageBoxVariant =
  | 'default'
  | 'info'
  | 'warning'
  | 'error'
  | 'success'

const variantIcons = {
  default: IconInfo,
  info: IconShield,
  warning: IconWarning,
  error: IconWarning,
  success: IconCheck,
}

export type MessageBoxDataTestId = {
  root?: string
  icon?: string
  headline?: string
  description?: string
  action?: string
}

type MessageBoxOwnProps = {
  /** `default` neutral, `info` blue, `warning` orange, `error` red, `success` green. */
  variant?: MessageBoxVariant
  /** Toggles the leading glyph, which is picked from the variant. */
  icon?: boolean
  headline?: ReactNode
  /** Trailing control, e.g. a small `Button`; drops below the text in narrow containers unless `actionPlacement='bottom'`. */
  action?: ReactNode
  /** `end` puts the action beside the text, `bottom` always below it. */
  actionPlacement?: 'end' | 'bottom'
  dataTestId?: MessageBoxDataTestId
}

type MessageBoxImplProps = Omit<
  HTMLAttributes<HTMLElement>,
  keyof MessageBoxOwnProps
> &
  MessageBoxOwnProps & { as?: ElementType }

export type MessageBoxProps<E extends ElementType = never> = [E] extends [never]
  ? MessageBoxImplProps
  : PolymorphicProps<E, MessageBoxOwnProps>

/** Inline note in a form or card, e.g. to explain a delay, a fee or a risk; `action` adds a trailing control. */
export const MessageBox = polymorphic<'div', MessageBoxOwnProps>(
  'MessageBox',
  (
    {
      as: Tag = 'div',
      variant = 'default',
      icon = true,
      headline,
      action,
      actionPlacement = 'end',
      className,
      children,
      dataTestId,
      ...rest
    }: MessageBoxImplProps,
    ref,
  ) => {
    const Icon = variantIcons[variant]

    return (
      <Tag
        ref={ref}
        className={cn(styles.box, styles[variant], className)}
        data-testid={dataTestId?.root}
        {...rest}
      >
        {icon ? (
          <span
            className={styles.icon}
            aria-hidden='true'
            data-testid={dataTestId?.icon}
          >
            <Icon />
          </span>
        ) : null}
        <div
          className={cn(
            styles.content,
            actionPlacement === 'bottom' && styles.bottom,
          )}
        >
          <div className={styles.text}>
            {headline != null ? (
              <div
                className={styles.headline}
                data-testid={dataTestId?.headline}
              >
                {headline}
              </div>
            ) : null}
            {children != null ? (
              <div
                className={styles.description}
                data-testid={dataTestId?.description}
              >
                {children}
              </div>
            ) : null}
          </div>
          {action != null ? (
            <div className={styles.action} data-testid={dataTestId?.action}>
              {action}
            </div>
          ) : null}
        </div>
      </Tag>
    )
  },
)
