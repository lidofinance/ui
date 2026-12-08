import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'

import { Steps } from './Steps'

const steps = [{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]

describe('Steps', () => {
  it('marks only the current step with aria-current', () => {
    render(<Steps steps={steps} current={1} />)
    expect(
      screen.getByText('Two').closest('li')?.getAttribute('aria-current'),
    ).toBe('step')
    expect(
      screen.getByText('One').closest('li')?.getAttribute('aria-current'),
    ).toBeNull()
  })

  it('renders a check icon for completed steps', () => {
    const { container } = render(<Steps steps={steps} current={2} />)
    expect(container.querySelectorAll('[data-status="done"]').length).toBe(2)
  })

  it('renders an ordered list and announces completed steps', () => {
    render(<Steps steps={steps} current={1} />)
    expect(screen.getByRole('list').tagName).toBe('OL')
    expect(screen.getByText('(completed)')).toBeTruthy()
  })

  it('supports two steps', () => {
    render(<Steps steps={steps.slice(0, 2)} current={0} />)
    expect(screen.getAllByRole('listitem').length).toBe(2)
  })

  it('renders no buttons without onStepClick', () => {
    render(<Steps steps={steps} current={2} />)
    expect(screen.queryAllByRole('button').length).toBe(0)
  })

  it('makes only completed steps clickable', () => {
    const onStepClick = vi.fn()
    render(<Steps steps={steps} current={2} onStepClick={onStepClick} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBe(2)
    fireEvent.click(buttons[0])
    expect(onStepClick).toHaveBeenCalledWith(0)
  })

  it('exposes orientation and forwards ref', () => {
    const ref = { current: null as HTMLDivElement | null }
    render(
      <Steps
        ref={ref}
        steps={steps}
        current={0}
        orientation='vertical'
        dataTestId={{ root: 'st' }}
      />,
    )
    expect(screen.getByTestId('st')).toBe(ref.current)
    expect(screen.getByRole('list').getAttribute('data-orientation')).toBe(
      'vertical',
    )
  })

  it('keeps item nodes stable when current changes with onStepClick', () => {
    const { container, rerender } = render(
      <Steps steps={steps} current={1} onStepClick={() => {}} />,
    )
    const items = Array.from(container.querySelectorAll('li > span'))
    const circles = Array.from(container.querySelectorAll('[data-status]'))
    rerender(<Steps steps={steps} current={2} onStepClick={() => {}} />)
    expect(Array.from(container.querySelectorAll('li > span'))).toEqual(items)
    expect(Array.from(container.querySelectorAll('[data-status]'))).toEqual(
      circles,
    )
    expect(screen.getAllByRole('button').length).toBe(2)
  })

  it('names the step button after its label', () => {
    render(<Steps steps={steps} current={1} onStepClick={() => {}} />)
    expect(screen.getByRole('button', { name: /One/ })).toBeTruthy()
    expect(
      screen.queryAllByText(/One/, { ignore: '[aria-hidden="true"]' }),
    ).toHaveLength(0)
  })
})

describe('Steps labels', () => {
  it('uses a custom completed label', () => {
    render(
      <Steps
        steps={steps}
        current={1}
        labels={{ completed: '(abgeschlossen)' }}
      />,
    )
    expect(screen.getByText('(abgeschlossen)')).toBeTruthy()
    expect(screen.queryByText('(completed)')).toBeNull()
  })
})

describe('Steps overflow', () => {
  const stub = (el: HTMLElement, prop: string, value: number) =>
    Object.defineProperty(el, prop, { value, configurable: true })

  it('sets data-fade-end when the list overflows', () => {
    render(<Steps steps={steps} current={0} orientation='horizontal' />)
    const list = screen.getByRole('list')
    stub(list, 'scrollWidth', 500)
    stub(list, 'clientWidth', 200)
    fireEvent.scroll(list)
    expect(list).toHaveAttribute('data-fade-end')
  })

  afterEach(() => vi.restoreAllMocks())

  // Item i spans [100 + 100i, 140 + 100i] in a 100px list, so centering it sets scrollLeft to 70 + 100i.
  const setup = (current: number) => {
    const { rerender } = render(
      <Steps steps={steps} current={0} orientation='horizontal' />,
    )
    const list = screen.getByRole('list')
    stub(list, 'clientWidth', 100)
    const rect = (left: number, width: number) => ({ left, width }) as DOMRect
    list.getBoundingClientRect = () => rect(0, 100)
    Array.from(list.children).forEach((li, i) => {
      const item = li.firstElementChild as HTMLElement
      item.getBoundingClientRect = () => rect(100 + i * 100, 40)
    })
    rerender(<Steps steps={steps} current={current} orientation='horizontal' />)
    return list
  }

  it('scrolls the list to the current step', () => {
    expect(setup(1).scrollLeft).toBe(170)
  })

  it('centers the last step when current is past the end', () => {
    expect(setup(steps.length + 5).scrollLeft).toBe(270)
  })

  it('does not scroll in column layout', () => {
    const real = window.getComputedStyle
    vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) => {
      const style = real(el, pseudo)
      return el.tagName === 'OL'
        ? ({ ...style, flexDirection: 'column' } as CSSStyleDeclaration)
        : style
    })
    expect(setup(1).scrollLeft).toBe(0)
  })
})
