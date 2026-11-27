import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Badge } from './Badge'
import styles from './Badge.module.css'

describe('Badge', () => {
  it('renders the label and skips the icon slot without an icon', () => {
    render(<Badge dataTestId={{ root: 'badge', icon: 'icon' }}>Audited</Badge>)
    expect(screen.getByTestId('badge')).toHaveTextContent('Audited')
    expect(screen.queryByTestId('icon')).toBeNull()
  })

  it('renders a decorative icon', () => {
    render(
      <Badge icon={<svg />} dataTestId={{ icon: 'icon' }}>
        Audited
      </Badge>,
    )
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses the default variant unless one is passed', () => {
    const { rerender } = render(
      <Badge dataTestId={{ root: 'badge' }}>Audited</Badge>,
    )
    expect(screen.getByTestId('badge')).not.toHaveClass(styles.warning)
    rerender(
      <Badge variant='warning' dataTestId={{ root: 'badge' }}>
        Audited
      </Badge>,
    )
    expect(screen.getByTestId('badge')).toHaveClass(styles.warning)
  })
})
