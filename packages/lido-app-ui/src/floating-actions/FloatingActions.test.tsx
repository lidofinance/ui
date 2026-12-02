import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'

import { CtaBar } from '../cta-bar'
import { IconButton } from '../icon-button'
import { FloatingActions } from './FloatingActions'

const button = <IconButton icon='?' aria-label='FAQ' />
const bar = (
  <CtaBar
    title='EarnETH'
    action={<button type='button'>Deposit</button>}
    dataTestId={{ root: 'bar' }}
  />
)

describe('FloatingActions', () => {
  it('renders the bar and the button', () => {
    render(<FloatingActions button={button} bar={bar} />)
    expect(screen.getByTestId('bar')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'FAQ' })).toBeInTheDocument()
  })

  it('keeps only the button when the bar is conditionally off', () => {
    const show = false
    render(
      <FloatingActions
        button={button}
        bar={show && bar}
        dataTestId={{ root: 'root' }}
      />,
    )
    expect(screen.queryByTestId('bar')).toBeNull()
    expect(screen.getByRole('button', { name: 'FAQ' })).toBeInTheDocument()
    // only the button wrapper remains in the row
    expect(screen.getByTestId('root').firstElementChild!.children).toHaveLength(
      1,
    )
  })

  it('renders the bar without a button', () => {
    render(<FloatingActions bar={bar} />)
    expect(screen.getByTestId('bar')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'FAQ' })).toBeNull()
  })

  describe('hideBarWhileVisible', () => {
    let report: (isIntersecting: boolean) => void = () => {}
    let observed: Element | undefined

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    const stubObserver = () => {
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          constructor(callback: IntersectionObserverCallback) {
            report = (isIntersecting) =>
              callback(
                [{ isIntersecting } as IntersectionObserverEntry],
                this as unknown as IntersectionObserver,
              )
          }
          observe(target: Element) {
            observed = target
          }
          disconnect() {}
        },
      )
    }

    it('hides the bar while the element is on screen and shows it once it leaves', () => {
      stubObserver()
      const target = document.createElement('div')
      render(
        <FloatingActions
          button={button}
          bar={bar}
          hideBarWhileVisible={{ current: target }}
        />,
      )
      expect(observed).toBe(target)
      const wrapper = screen.getByTestId('bar').parentElement!
      // hidden from the first render, before the observer reports
      expect(wrapper).toHaveAttribute('data-state', 'closed')
      expect(wrapper).toHaveAttribute('aria-hidden', 'true')

      act(() => report(false))
      expect(wrapper).toHaveAttribute('data-state', 'open')
      expect(wrapper).not.toHaveAttribute('aria-hidden')

      act(() => report(true))
      expect(wrapper).toHaveAttribute('data-state', 'closed')
    })

    it('shows the bar when the ref is empty', () => {
      stubObserver()
      render(
        <FloatingActions bar={bar} hideBarWhileVisible={{ current: null }} />,
      )
      expect(screen.getByTestId('bar').parentElement).toHaveAttribute(
        'data-state',
        'open',
      )
    })
  })

  it('sets the bottom offset vars on the root', () => {
    render(
      <FloatingActions
        button={button}
        bottomOffset={{ base: 96, smDown: 72 }}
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
      <FloatingActions
        ref={ref}
        button={button}
        dataTestId={{ root: 'root' }}
      />,
    )
    expect(ref.current).toBe(screen.getByTestId('root'))
  })
})
