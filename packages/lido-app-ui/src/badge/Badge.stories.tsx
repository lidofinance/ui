import type { Meta, StoryObj } from '@storybook/react'

import { ContainerWidths, StorySection } from '../../.storybook/components'
import { IconShield } from '../icons'
import { Badge } from '.'

const meta: Meta<typeof Badge> = {
  title: 'Tags & Badges/Badge',
  component: Badge,
  args: {
    children: 'Badge text',
    icon: <IconShield />,
  },
  argTypes: {
    children: { control: { type: 'text' } },
    variant: {
      control: { type: 'select' },
      options: ['default', 'info', 'success', 'active', 'warning', 'error'],
      table: { defaultValue: { summary: 'default' } },
    },
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=6568-23462',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  parameters: {
    docs: {
      description: {
        story: 'With a leading icon.',
      },
    },
  },
}

export const Variants: Story = {
  render: (args) => (
    <StorySection>
      {(
        ['default', 'info', 'success', 'active', 'warning', 'error'] as const
      ).map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </StorySection>
  ),
  parameters: {
    controls: { include: ['icon'] },
    docs: {
      description: {
        story:
          '`variant` tints the fill, border, label and icon: neutral `default` or one of the status colours.',
      },
    },
  },
}

export const WithoutIcon: Story = {
  args: {
    icon: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: 'No `icon` passed — the icon slot is skipped entirely.',
      },
    },
  },
}

export const NarrowWidths: Story = {
  args: {
    children: 'Distributed validator technology cluster',
  },
  render: (args) => (
    <ContainerWidths widths={[160, 240, 320]}>
      <Badge {...args} />
    </ContainerWidths>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Long labels truncate with an ellipsis; the icon keeps its size.',
      },
    },
  },
}
