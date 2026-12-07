import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer, StorySection } from '../../.storybook/components'
import { IconLightning } from '../icons'
import { NavLink } from './NavLink'

const meta: Meta<typeof NavLink> = {
  title: 'Navigation/NavLink',
  component: NavLink,
  argTypes: {
    active: {
      control: 'boolean',
    },
    icon: {
      options: ['none', 'lightning'],
      mapping: { none: undefined, lightning: <IconLightning /> },
      control: 'select',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const nav = { display: 'flex', gap: 24 }

export const Basic: Story = {
  args: { href: '#', children: 'Stake', active: true },
}

export const InNavigation: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <nav style={nav}>
      <NavLink href='#' active>
        Stake
      </NavLink>
      <NavLink href='#'>Earn</NavLink>
      <NavLink href='#'>Lend</NavLink>
      <NavLink href='#'>Yieldcoin</NavLink>
      <NavLink href='#'>Swap</NavLink>
      <NavLink href='#'>Portfolio</NavLink>
    </nav>
  ),
}

export const WithIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <nav style={nav}>
      <NavLink href='#' active icon={<IconLightning />}>
        Lend
      </NavLink>
      <NavLink href='https://lido.fi'>Stake</NavLink>
      <NavLink href='https://lido.fi'>Earn</NavLink>
      <NavLink href='https://lido.fi'>Yieldcoin</NavLink>
      <NavLink href='https://lido.fi'>Swap</NavLink>
    </nav>
  ),
}

export const WithChevron: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'The chevron points up while the item is `active` or `aria-expanded`; use it for items that open a dropdown.',
      },
    },
  },
  render: function Render() {
    const [open, setOpen] = useState(true)
    return (
      <StoryContainer gap={24}>
        <StorySection title='Default' row>
          <NavLink href='#' chevron>
            More
          </NavLink>
        </StorySection>
        <StorySection title='Active' row>
          <NavLink href='#' chevron active>
            More
          </NavLink>
        </StorySection>
        <StorySection title='Expanded (click to toggle)' row>
          <NavLink
            href='#'
            chevron
            aria-expanded={open}
            onClick={(e) => {
              e.preventDefault()
              setOpen((v) => !v)
            }}
          >
            More
          </NavLink>
        </StorySection>
        <StorySection title='In navigation' row>
          <nav style={nav}>
            <NavLink href='#' active>
              Stake
            </NavLink>
            <NavLink href='#'>Earn</NavLink>
            <NavLink href='#' chevron>
              More
            </NavLink>
          </nav>
        </StorySection>
      </StoryContainer>
    )
  },
}
