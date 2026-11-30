import type { HTMLAttributes, MouseEventHandler, ReactNode, Ref } from 'react'

import type {
  IconButtonAsButtonProps,
  IconButtonAsLinkProps,
} from '../icon-button'

type FaqOmitted = 'variant' | 'counter' | 'counterLabel'

/** Internal: the FAQ button's `IconButton` props (without `variant` and counter props); `ref` reaches the button or link. */
export type FloatingActionsFaqProps = (
  | Omit<IconButtonAsButtonProps, FaqOmitted>
  | Omit<IconButtonAsLinkProps, FaqOmitted>
) & { ref?: Ref<HTMLButtonElement | HTMLAnchorElement> }

export type FloatingCtaBarDataTestId = {
  root?: string
  bar?: string
  title?: string
  detail?: string
  /** The FAQ button. */
  faq?: string
}

type FloatingCtaBarBaseProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** Product or action name, e.g. "EarnETH". Leave out with `action` for the FAQ button alone. */
  title?: ReactNode
  /** Muted detail after the title, e.g. "5.12% APY"; wraps under it when space runs out. */
  detail?: ReactNode
  /** The call to action, usually a small `Button` (link or button). */
  action?: ReactNode
  /** Shows the bar; when off (or with no `title` and `action`) only the FAQ button stays, in the same spot. Use it to show the bar once the main form scrolls out of view. Defaults to true. */
  showCta?: boolean
  /** Distance in px from the viewport bottom (plus the safe-area inset) while floating. Applies at every width unless `mobileBottomOffset` is set. Defaults to 20. */
  bottomOffset?: number
  /** Distance in px at 600px and below. Defaults to `bottomOffset` when it is set, otherwise 12. */
  mobileBottomOffset?: number
}

/** Internal props of `FloatingActions`. */
export type FloatingActionsProps = FloatingCtaBarBaseProps & {
  faq: FloatingActionsFaqProps
  dataTestId?: Omit<FloatingCtaBarDataTestId, 'faq'>
}

export type FloatingCtaBarProps = FloatingCtaBarBaseProps & {
  /** Icon of the FAQ button at the bottom right. Defaults to `IconQuestion`. */
  faqIcon?: ReactNode
  /** Accessible name of the FAQ button. Defaults to "FAQ". */
  faqLabel?: string
  /** Opens the FAQ, e.g. a `Drawer`. */
  onFaqClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
  /** Makes the FAQ button a link to this URL instead of a button. */
  faqHref?: string
  /** Ref to the FAQ button (or link with `faqHref`), e.g. to return focus to it. */
  faqRef?: Ref<HTMLButtonElement | HTMLAnchorElement>
  dataTestId?: FloatingCtaBarDataTestId
}
