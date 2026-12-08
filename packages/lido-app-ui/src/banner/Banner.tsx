import type { ElementType, HTMLAttributes, ReactNode } from 'react'

import type { MessageBoxVariant } from '../message-box'
import cn from 'classnames'

import { polymorphic, type PolymorphicProps } from '../utils'
import styles from './Banner.module.css'

export type BannerDataTestId = {
  root?: string
  icon?: string
  title?: string
  description?: string
  action?: string
}

export type BannerVariant = MessageBoxVariant

type BannerOwnProps = {
  /** `default` neutral, `info` blue, `warning` orange, `error` red, `success` green. */
  variant?: BannerVariant
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  dataTestId?: BannerDataTestId
}

type BannerImplProps = Omit<HTMLAttributes<HTMLElement>, keyof BannerOwnProps> &
  BannerOwnProps & { as?: ElementType }

export type BannerProps<E extends ElementType = never> = [E] extends [never]
  ? BannerImplProps
  : PolymorphicProps<E, BannerOwnProps>

/** Compact card row: icon, title and description, with an optional `action` slot on the right (usually a `Button`). Needs a definite-width parent (it fills it). */
export const Banner = polymorphic<'div', BannerOwnProps>(
  'Banner',
  (
    {
      as: Tag = 'div',
      variant = 'default',
      icon,
      title,
      description,
      action,
      className,
      dataTestId,
      ...rest
    }: BannerImplProps,
    ref,
  ) => (
    <Tag
      ref={ref}
      className={cn(styles.banner, styles[variant], className)}
      data-testid={dataTestId?.root}
      {...rest}
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          {icon ? (
            <span className={styles.icon} data-testid={dataTestId?.icon}>
              {icon}
            </span>
          ) : null}
          <div className={styles.text}>
            <p className={styles.title} data-testid={dataTestId?.title}>
              {title}
            </p>
            {description ? (
              <p
                className={styles.description}
                data-testid={dataTestId?.description}
              >
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {action ? (
          <div className={styles.action} data-testid={dataTestId?.action}>
            {action}
          </div>
        ) : null}
      </div>
    </Tag>
  ),
)
