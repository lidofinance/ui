import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { PageContent } from './PageContent'

describe('PageContent', () => {
  it('renders children and spreads rest', () => {
    render(
      <PageContent data-testid='pc' className='x'>
        <span>hi</span>
      </PageContent>,
    )
    const el = screen.getByTestId('pc')
    expect(el.textContent).toBe('hi')
    expect(el.className).toMatch(/x$/)
  })

  it('applies narrow variant class', () => {
    render(<PageContent data-testid='pc' variant='narrow' />)
    expect(screen.getByTestId('pc').className).toMatch(/narrow/)
  })

  it('overrides the width cap with maxWidth', () => {
    render(<PageContent data-testid='pc' maxWidth={520} />)
    expect(screen.getByTestId('pc').style.getPropertyValue('--local-max')).toBe(
      '520px',
    )
  })

  it('sets per-breakpoint gap vars', () => {
    render(<PageContent data-testid='pc' gap={{ base: 32, smDown: 20 }} />)
    const { style } = screen.getByTestId('pc')
    expect(style.getPropertyValue('--local-content-gap')).toContain('32px')
    expect(style.getPropertyValue('--local-content-gap-sm')).toContain('20px')
  })

  it('sets per-breakpoint paddingTop vars', () => {
    render(
      <PageContent data-testid='pc' paddingTop={{ base: 32, smDown: 24 }} />,
    )
    const { style } = screen.getByTestId('pc')
    expect(style.getPropertyValue('--local-content-padding-top')).toContain(
      '32px',
    )
    expect(style.getPropertyValue('--local-content-padding-top-sm')).toContain(
      '24px',
    )
  })

  it('sets no inline vars by default', () => {
    render(<PageContent data-testid='pc' />)
    expect(screen.getByTestId('pc').getAttribute('style')).toBeNull()
  })
})
