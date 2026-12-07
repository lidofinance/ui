import type { Meta, StoryObj } from '@storybook/react'

import { ContainerWidths } from '../../.storybook/components'
import { Button } from '../button'
import { SectionTitle } from '.'

const meta: Meta<typeof SectionTitle> = {
  title: 'Content & Data/SectionTitle',
  component: SectionTitle,
  args: {
    title: 'Choose a token to claim',
    subtitle:
      'Splitter addresses receive stETH. Choose the token for your Rewards Address.',
  },
  argTypes: {
    title: { control: { type: 'text' } },
    subtitle: { control: { type: 'text' } },
    size: { control: { type: 'inline-radio' }, options: ['default', 'large'] },
    titleAs: {
      control: { type: 'select' },
      options: [undefined, 'p', 'h1', 'h2', 'h3'],
    },
  },
  render: (args) => (
    <div style={{ width: 620 }}>
      <SectionTitle {...args} />
    </div>
  ),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=5418-544',
    },
    layout: 'padded',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Just a title and subtitle — no icon, no action.',
      },
    },
  },
}

export const WithTooltip: Story = {
  args: {
    tooltip: 'Splitter addresses receive stETH.',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Adds the info glyph after the title — hover or focus it to reveal the `tooltip` content. No action button here.',
      },
    },
  },
}

export const WithAction: Story = {
  args: {
    action: (
      <Button variant='outline' size='small'>
        Learn more
      </Button>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          '`action` (typically a `Button`) pinned to the top-right of the row — independent of `tooltip`, no info glyph here.',
      },
    },
  },
}

export const WithTooltipAndAction: Story = {
  args: {
    tooltip: 'Splitter addresses receive stETH.',
    action: (
      <Button variant='outline' size='small'>
        Learn more
      </Button>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: '`tooltip` and `action` can be turned on at the same time.',
      },
    },
  },
}

export const LargeSize: Story = {
  args: {
    size: 'large',
    title: 'Tools',
    subtitle: undefined,
    action: <Button size='small'>All</Button>,
  },
}

export const NarrowContainers: Story = {
  render: (args) => (
    <ContainerWidths>
      <SectionTitle
        {...args}
        title='Choose a token to claim for your Rewards Address'
        tooltip='Splitter addresses receive stETH.'
        action={
          <Button variant='outline' size='small'>
            Learn more
          </Button>
        }
      />
    </ContainerWidths>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Long titles wrap instead of overflowing; the action keeps its size and moves to its own row once the title column would get narrower than 10rem.',
      },
    },
  },
}
