import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TEXT } from '../colors/colorTokens'
import {
  Caption,
  H1,
  H2,
  GroupName,
  Typography,
  typographyColors,
  typographyWeights,
  type TypographyVariant,
} from './Typography'
import styles from './Typography.module.css'

const renderTypography = (ui: React.ReactElement) => {
  render(ui)
  return screen.getByText('T')
}

describe('Typography', () => {
  it.each<[TypographyVariant, string]>([
    ['h1', 'H1'],
    ['h2', 'H2'],
    ['h3', 'H3'],
    ['amount', 'P'],
    ['bodyLarge', 'P'],
    ['body', 'P'],
    ['description', 'P'],
    ['caption', 'P'],
    ['inherit', 'SPAN'],
  ])('renders %s as <%s>', (variant, tag) => {
    const el = renderTypography(<Typography variant={variant}>T</Typography>)
    expect(el.tagName).toBe(tag)
    expect(el).toHaveClass(styles[variant])
  })

  it('defaults to body as p', () => {
    const el = renderTypography(<Typography>T</Typography>)
    expect(el.tagName).toBe('P')
    expect(el).toHaveClass(styles.body)
  })

  it('overrides the tag with as and keeps the class', () => {
    const el = renderTypography(
      <Typography variant='h2' as='div'>
        T
      </Typography>,
    )
    expect(el.tagName).toBe('DIV')
    expect(el).toHaveClass(styles.h2)
  })

  it.each(typographyWeights)('applies weight %s', (weight) => {
    const el = renderTypography(
      <Typography variant='h2' weight={weight}>
        T
      </Typography>,
    )
    expect(el).toHaveClass(styles[`weight-${weight}`])
  })

  it('has no weight class without weight', () => {
    const el = renderTypography(<Typography variant='h2'>T</Typography>)
    expect(el.className).not.toMatch(/weight-/)
  })

  it('adds the color class', () => {
    const el = renderTypography(<Typography color='error'>T</Typography>)
    expect(el).toHaveClass(styles['color-error'])
  })

  it('has no color class without color', () => {
    const el = renderTypography(<Typography>T</Typography>)
    expect(el.className).not.toMatch(/color-/)
  })

  it.each([
    ['richInput', 'amount'],
    ['groupName', 'caption'],
  ] as const)('renders deprecated %s like %s', (variant, resolved) => {
    const el = renderTypography(<Typography variant={variant}>T</Typography>)
    expect(el.tagName).toBe('P')
    expect(el).toHaveClass(styles[resolved])
  })

  it('keeps deprecated GroupName identical to Caption', () => {
    expect(GroupName).toBe(Caption)
  })

  it('maps typographyColors to text tokens, except active-hover', () => {
    const tokens = TEXT.filter((token) => token.name !== 'active-hover')
    expect([...typographyColors].sort()).toEqual(
      tokens.map((t) => t.name).sort(),
    )
    for (const token of tokens) {
      expect(token.cssVar).toBe(`--lido-app-ui-color-text-${token.name}`)
    }
  })

  it('inherit applies weight and color but no font variant class', () => {
    const el = renderTypography(
      <Typography variant='inherit' weight='semibold' color='success'>
        T
      </Typography>,
    )
    expect(el).toHaveClass(
      styles.inherit,
      styles['weight-semibold'],
      styles['color-success'],
    )
    expect(el).not.toHaveClass(styles.body)
  })

  it('inherit honours as', () => {
    const el = renderTypography(
      <Typography variant='inherit' as='h3'>
        T
      </Typography>,
    )
    expect(el.tagName).toBe('H3')
    expect(el).toHaveClass(styles.inherit)
  })

  it('adds truncate class only when set', () => {
    const el = renderTypography(<Typography truncate>T</Typography>)
    expect(el).toHaveClass(styles.truncate)
  })

  it('has no truncate class by default', () => {
    const el = renderTypography(<Typography>T</Typography>)
    expect(el).not.toHaveClass(styles.truncate)
  })

  it('renders the `as` element and forwards the ref', () => {
    const ref = createRef<HTMLElement>()
    render(
      <Typography as='section' ref={ref} data-testid='r'>
        x
      </Typography>,
    )
    const el = screen.getByTestId('r')
    expect(el.tagName).toBe('SECTION')
    expect(ref.current).toBe(el)
  })

  it('supports `as` on the shortcuts and keeps their default tag', () => {
    render(
      <>
        <H1 as='div'>a</H1>
        <H2>b</H2>
      </>,
    )
    expect(screen.getByText('a').tagName).toBe('DIV')
    expect(screen.getByText('b').tagName).toBe('H2')
  })
})
