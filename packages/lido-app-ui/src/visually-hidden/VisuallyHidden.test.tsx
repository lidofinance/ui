import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { VisuallyHidden } from './VisuallyHidden'

describe('VisuallyHidden', () => {
  it('renders text in the accessibility tree and forwards the ref', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<VisuallyHidden ref={ref}>10 of 15</VisuallyHidden>)
    expect(screen.getByText('10 of 15')).toBe(ref.current)
    expect(ref.current?.tagName).toBe('SPAN')
  })

  it('renders the tag passed via `as`', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <VisuallyHidden as='div' ref={ref}>
        <h3>Question</h3>
        <p>Answer</p>
      </VisuallyHidden>,
    )
    expect(ref.current?.tagName).toBe('DIV')
    expect(screen.getByRole('heading', { name: 'Question' })).toBeTruthy()
  })
})
