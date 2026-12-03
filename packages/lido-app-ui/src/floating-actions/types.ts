import type { HTMLAttributes, ReactNode, RefObject } from 'react'

import type { Responsive } from '../utils'

export type FloatingActionsDataTestId = {
  root?: string
}

export type FloatingActionsProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> & {
  /** The round button at the bottom right, usually the FAQ opener: `<IconButton variant='surface' icon={<IconQuestion />} aria-label='FAQ' />`. */
  button?: ReactNode
  /** The bar beside the button, usually a `CtaBar`; shown at 1024px and below unless `barOnAllScreens` is set, centred on the page above 600px and at the start of the row at 600px and below. To show it only part of the time, use `hideBarWhileVisible` rather than passing it conditionally, so the button does not shift when the bar comes and goes. */
  bar?: ReactNode
  /** Shows the bar at every viewport width. By default it shows only at 1024px and below (tablet and mobile), and wider screens get the button alone. */
  barOnAllScreens?: boolean
  /** Hides the bar (with a fade) while this element is on screen, e.g. the deposit form the bar's action leads back to. The bar keeps its space while hidden, so the button stays in place. The element must be mounted together with the row. */
  hideBarWhileVisible?: RefObject<Element | null>
  /** Distance in px from the viewport bottom (plus the safe-area inset) while floating, e.g. `{ base: 24, smDown: 8 }`. Defaults to 20, and 12 at 600px and below. */
  bottomOffset?: Responsive<number>
  dataTestId?: FloatingActionsDataTestId
}
