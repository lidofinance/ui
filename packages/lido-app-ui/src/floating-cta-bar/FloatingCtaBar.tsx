import { forwardRef } from 'react'

import { IconQuestion } from '../icons'
import { FloatingActions } from './FloatingActions'
import type { FloatingActionsFaqProps, FloatingCtaBarProps } from './types'

export type { FloatingCtaBarDataTestId, FloatingCtaBarProps } from './types'

/** Floating bar with a title, a muted detail and a primary action, plus the FAQ button at the bottom right; stops above the Footer. Without `title` and `action` it is the FAQ button alone (replaces `Fab`). Render it in `Layout`/`SidebarInset` between `Main` and `Footer`. */
export const FloatingCtaBar = forwardRef<HTMLDivElement, FloatingCtaBarProps>(
  (
    {
      faqIcon = <IconQuestion />,
      faqLabel = 'FAQ',
      onFaqClick,
      faqHref,
      faqRef,
      dataTestId,
      ...rest
    },
    ref,
  ) => {
    const { faq: faqTestId, ...barTestIds } = dataTestId ?? {}
    const faq: FloatingActionsFaqProps = {
      icon: faqIcon,
      'aria-label': faqLabel,
      onClick: onFaqClick,
      ...(faqHref === undefined ? {} : { href: faqHref }),
      ref: faqRef,
      dataTestId: faqTestId === undefined ? undefined : { root: faqTestId },
    } as FloatingActionsFaqProps

    return (
      <FloatingActions ref={ref} faq={faq} dataTestId={barTestIds} {...rest} />
    )
  },
)

FloatingCtaBar.displayName = 'FloatingCtaBar'
