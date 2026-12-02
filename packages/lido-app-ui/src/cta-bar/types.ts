import type { HTMLAttributes, ReactNode } from 'react'

export type CtaBarDataTestId = {
  root?: string
  title?: string
  detail?: string
}

/** Props of `CtaBar`, which is only meant for the `bar` slot of `FloatingActions`. */
export type CtaBarProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** Product or action name, e.g. "EarnETH". */
  title: ReactNode
  /** Muted detail after the title, e.g. "5.12% APY"; wraps under it when space runs out. */
  detail?: ReactNode
  /** The call to action, usually a small `Button` (link or button). */
  action: ReactNode
  dataTestId?: CtaBarDataTestId
}
