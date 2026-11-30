import type { HTMLAttributes, ReactNode } from 'react'

import type {
  IconButtonAsButtonProps,
  IconButtonAsLinkProps,
} from '../icon-button'

type FaqOmitted = 'variant' | 'counter' | 'counterLabel'

/** Props of the FAQ button: an `IconButton` without `variant` and counter props. */
export type FloatingCtaBarFaqProps =
  | Omit<IconButtonAsButtonProps, FaqOmitted>
  | Omit<IconButtonAsLinkProps, FaqOmitted>

export type FloatingCtaBarDataTestId = {
  root?: string
  bar?: string
  title?: string
  detail?: string
}

export type FloatingCtaBarProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> & {
  /** Product or action name, e.g. "EarnETH". */
  title: ReactNode
  /** Muted detail after the title, e.g. "5.12% APY"; wraps under it when space runs out. */
  detail?: ReactNode
  /** The call to action, usually a small `Button` (link or button). */
  action: ReactNode
  /** The FAQ button at the bottom right, e.g. `{ icon: <IconQuestion />, 'aria-label': 'FAQ', onClick }`. */
  faq: FloatingCtaBarFaqProps
  /** Shows the bar; when off only the FAQ button stays, in the same spot. Use it to show the bar once the main form scrolls out of view. Defaults to true. */
  showCta?: boolean
  /** Distance in px from the viewport bottom (plus the safe-area inset) while floating. Applies at every width unless `mobileBottomOffset` is set. Defaults to 20. */
  bottomOffset?: number
  /** Distance in px at 600px and below. Defaults to `bottomOffset` when it is set, otherwise 12. */
  mobileBottomOffset?: number
  dataTestId?: FloatingCtaBarDataTestId
}
