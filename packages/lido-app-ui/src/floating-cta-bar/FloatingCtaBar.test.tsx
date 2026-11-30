import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'

import { FloatingCtaBar } from './FloatingCtaBar'

describe('FloatingCtaBar', () => {
  it('renders the title, detail, action and FAQ button', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        detail='5.12% APY'
        action={<button type='button'>Deposit</button>}
      />,
    )
    expect(screen.getByText('EarnETH')).toBeInTheDocument()
    expect(screen.getByText('5.12% APY')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Deposit' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'FAQ' })).toBeInTheDocument()
  })

  it('skips the detail when not passed', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        dataTestId={{ detail: 'detail' }}
      />,
    )
    expect(screen.queryByTestId('detail')).toBeNull()
  })

  it('keeps only the FAQ button when showCta is off', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        showCta={false}
        dataTestId={{ bar: 'bar' }}
      />,
    )
    expect(screen.queryByTestId('bar')).toBeNull()
    expect(screen.queryByText('EarnETH')).toBeNull()
    expect(screen.getByRole('button', { name: 'FAQ' })).toBeInTheDocument()
  })

  it('renders the FAQ button as a link with href', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        faqHref='/faq'
      />,
    )
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute(
      'href',
      '/faq',
    )
  })

  it('sets the bottom offset vars on the root', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        bottomOffset={96}
        mobileBottomOffset={72}
        dataTestId={{ root: 'root' }}
      />,
    )
    const root = screen.getByTestId('root')
    expect(root.style.getPropertyValue('--local-bottom-offset')).toBe('96px')
    expect(root.style.getPropertyValue('--local-bottom-offset-sm')).toBe('72px')
  })

  it('forwards ref to the root', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <FloatingCtaBar
        ref={ref}
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        dataTestId={{ root: 'root' }}
      />,
    )
    expect(ref.current).toBe(screen.getByTestId('root'))
  })

  it('renders the FAQ button alone without a title and action', () => {
    render(<FloatingCtaBar dataTestId={{ bar: 'bar' }} />)
    expect(screen.queryByTestId('bar')).toBeNull()
    expect(screen.getByRole('button', { name: 'FAQ' })).toBeInTheDocument()
  })

  it('forwards faqRef to the FAQ button', () => {
    const faqRef = createRef<HTMLButtonElement>()
    render(<FloatingCtaBar faqRef={faqRef} />)
    expect(faqRef.current).toBe(screen.getByRole('button', { name: 'FAQ' }))
  })

  it('wires the FAQ label, click handler and test id', () => {
    const onFaqClick = vi.fn()
    render(
      <FloatingCtaBar
        faqLabel='Help'
        onFaqClick={onFaqClick}
        dataTestId={{ faq: 'faq' }}
      />,
    )
    const button = screen.getByRole('button', { name: 'Help' })
    expect(screen.getByTestId('faq')).toBe(button)
    fireEvent.click(button)
    expect(onFaqClick).toHaveBeenCalledOnce()
  })
})
