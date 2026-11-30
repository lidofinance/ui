import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { FloatingCtaBar } from './FloatingCtaBar'

const faq = { icon: '?', 'aria-label': 'FAQ' }

describe('FloatingCtaBar', () => {
  it('renders the title, detail, action and FAQ button', () => {
    render(
      <FloatingCtaBar
        title='EarnETH'
        detail='5.12% APY'
        action={<button type='button'>Deposit</button>}
        faq={faq}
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
        faq={faq}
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
        faq={faq}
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
        faq={{ ...faq, href: '/faq' }}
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
        faq={faq}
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
        faq={faq}
        dataTestId={{ root: 'root' }}
      />,
    )
    expect(ref.current).toBe(screen.getByTestId('root'))
  })
})
