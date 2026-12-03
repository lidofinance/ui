import type {
  IconButtonAsButtonProps,
  IconButtonAsLinkProps,
} from '../icon-button'
import type { Responsive } from '../utils'

type Omitted = 'variant' | 'counter' | 'counterLabel'

type FabOwnProps = {
  /** Distance in px from the viewport bottom (plus the safe-area inset) while floating, e.g. `{ base: 24, smDown: 8 }` to clear a bottom bar. Defaults to 20, and 12 at 600px and below. */
  bottomOffset?: Responsive<number>
  /** Distance in px at 600px and below. @deprecated Use `bottomOffset={{ base, smDown }}`. */
  mobileBottomOffset?: number
}

/** @deprecated Use `FloatingActionsProps` with an `IconButton` in `button`; see `Fab`. */
export type FabProps = FabOwnProps &
  (
    | Omit<IconButtonAsButtonProps, Omitted>
    | Omit<IconButtonAsLinkProps, Omitted>
  )
