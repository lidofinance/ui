import { forwardRef } from 'react'

import { FloatingActions } from '../floating-actions'
import { IconButton } from '../icon-button'
import { mergeResponsive } from '../utils'
import type { FabProps } from './types'

export type { FabProps }

/**
 * Floating surface IconButton at the viewport's bottom-right that stops above the Footer; render it in `Layout`/`SidebarInset` between `Main` and `Footer`.
 * @deprecated Use `FloatingActions`: `<FloatingActions button={<IconButton variant='surface' … />} />` renders the same button in the same spot with the full `IconButton` API, and takes a `CtaBar` in `bar`. Will be removed in the next major.
 */
// Kept for backward compatibility: FloatingActions with only the button.
export const Fab = forwardRef<HTMLButtonElement | HTMLAnchorElement, FabProps>(
  ({ bottomOffset, mobileBottomOffset, ...rest }, ref) => (
    <FloatingActions
      button={<IconButton variant='surface' {...rest} ref={ref} />}
      bottomOffset={mergeResponsive(
        bottomOffset,
        mobileBottomOffset === undefined
          ? undefined
          : { smDown: mobileBottomOffset },
      )}
    />
  ),
)

Fab.displayName = 'Fab'
