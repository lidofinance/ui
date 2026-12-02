import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Fab } from './Fab'

describe('Fab', () => {
  it('renders a button with an accessible name', () => {
    render(<Fab icon='?' aria-label='Help' />)
    const button = screen.getByRole('button', { name: 'Help' })
    expect(button).toHaveAttribute('type', 'button')
  })

  it('renders a link with href', () => {
    render(<Fab href='/faq' icon='?' aria-label='Help' />)
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute(
      'href',
      '/faq',
    )
  })

  it('applies dataTestId to root and icon', () => {
    render(
      <Fab
        icon='?'
        aria-label='Help'
        dataTestId={{ root: 'fab', icon: 'fab-icon' }}
      />,
    )
    expect(screen.getByTestId('fab')).toBe(screen.getByRole('button'))
    expect(screen.getByTestId('fab-icon')).toBeInTheDocument()
  })

  it('sets the bottom offset vars on the floating wrapper only when given', () => {
    const { rerender } = render(<Fab icon='?' aria-label='Help' />)
    // the floating root wraps the row and the FAQ slot that hold the button
    const wrapper = () =>
      screen.getByRole('button').parentElement!.parentElement!.parentElement!
    expect(wrapper().style.getPropertyValue('--local-bottom-offset')).toBe('')
    rerender(<Fab bottomOffset={96} icon='?' aria-label='Help' />)
    expect(wrapper().style.getPropertyValue('--local-bottom-offset')).toBe(
      '96px',
    )
  })

  it('sets a separate mobile bottom offset', () => {
    render(
      <Fab
        bottomOffset={96}
        mobileBottomOffset={72}
        icon='?'
        aria-label='Help'
      />,
    )
    const wrapper =
      screen.getByRole('button').parentElement!.parentElement!.parentElement!
    expect(wrapper.style.getPropertyValue('--local-bottom-offset')).toBe('96px')
    expect(wrapper.style.getPropertyValue('--local-bottom-offset-sm')).toBe(
      '72px',
    )
  })

  it('forwards ref', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Fab ref={ref} icon='?' aria-label='Help' />)
    expect(ref.current).toBe(screen.getByRole('button'))
  })

  it('takes a responsive bottom offset', () => {
    render(
      <Fab
        bottomOffset={{ base: 96, smDown: 72 }}
        icon='?'
        aria-label='Help'
      />,
    )
    const wrapper =
      screen.getByRole('button').parentElement!.parentElement!.parentElement!
    expect(wrapper.style.getPropertyValue('--local-bottom-offset')).toBe('96px')
    expect(wrapper.style.getPropertyValue('--local-bottom-offset-sm')).toBe(
      '72px',
    )
  })
})
