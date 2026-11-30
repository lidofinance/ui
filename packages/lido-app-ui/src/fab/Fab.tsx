import { forwardRef } from 'react'

import { FloatingActions } from '../floating-cta-bar/FloatingActions'
import type { FabProps } from './types'

export type { FabProps }

/**
 * Floating surface IconButton at the viewport's bottom-right that stops above the Footer; render it in `Layout`/`SidebarInset` between `Main` and `Footer`.
 * @deprecated Use `FloatingCtaBar`: `<FloatingCtaBar onFaqClick={…} />` renders the same button in the same spot, and adds the CTA bar when you pass `title` and `action`. Will be removed in the next major.
 */
// Kept for backward compatibility: FAQ-only FloatingActions with the full IconButton API.
export const Fab = forwardRef<HTMLButtonElement | HTMLAnchorElement, FabProps>(
  ({ bottomOffset, mobileBottomOffset, ...rest }, ref) => (
    <FloatingActions
      faq={{ ...rest, ref }}
      bottomOffset={bottomOffset}
      mobileBottomOffset={mobileBottomOffset}
    />
  ),
)

Fab.displayName = 'Fab'
