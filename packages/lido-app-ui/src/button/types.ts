import type { ReactNode } from 'react'

import type { ActionAsButtonProps, ActionAsLinkProps } from '../utils'

export type ButtonVariant = 'primary' | 'outline' | 'subtle' | 'ghost' | 'error'

export type ButtonSize = 'big' | 'small'

export type ButtonDataTestId = {
  root?: string
  iconLeft?: string
  iconRight?: string
  content?: string
  counter?: string
}

export type ButtonOwnProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Stretches to the full width of the container. */
  fullWidth?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  /**
   * Corner slot, aria-hidden. A number or string renders a default `Counter`
   * (`0` shows a "0" pill; use `counter={count || null}` to hide it), or pass a
   * `<Counter variant=...>` element. Announce the count with `counterLabel`.
   */
  counter?: ReactNode
  /** Spoken with the name, e.g. "3 unread". */
  counterLabel?: string
  dataTestId?: ButtonDataTestId
}

export type ButtonAsButtonProps = ButtonOwnProps &
  ActionAsButtonProps & {
    /**
     * Disables the button while `loading` (default `true`). Pass `false` to
     * keep it clickable with the spinner showing, e.g. to reopen a closed
     * transaction modal; `onClick` then fires during loading too.
     */
    disableOnLoading?: boolean
  }

export type ButtonAsLinkProps = ButtonOwnProps &
  ActionAsLinkProps & {
    disableOnLoading?: never
  }

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps
