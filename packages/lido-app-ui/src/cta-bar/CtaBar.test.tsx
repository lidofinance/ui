import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { CtaBar } from './CtaBar'

describe('CtaBar', () => {
  it('renders the title, detail and action', () => {
    render(
      <CtaBar
        title='EarnETH'
        detail='5.12% APY'
        action={<button type='button'>Deposit</button>}
      />,
    )
    expect(screen.getByText('EarnETH')).toBeInTheDocument()
    expect(screen.getByText('5.12% APY')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Deposit' })).toBeInTheDocument()
  })

  it('skips the detail when not passed', () => {
    render(
      <CtaBar
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        dataTestId={{ detail: 'detail' }}
      />,
    )
    expect(screen.queryByTestId('detail')).toBeNull()
  })

  it('applies dataTestId, className and forwards ref to the root', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <CtaBar
        ref={ref}
        className='custom'
        title='EarnETH'
        action={<button type='button'>Deposit</button>}
        dataTestId={{ root: 'root', title: 'title' }}
      />,
    )
    const root = screen.getByTestId('root')
    expect(ref.current).toBe(root)
    expect(root).toHaveClass('custom')
    expect(screen.getByTestId('title')).toHaveTextContent('EarnETH')
  })
})
