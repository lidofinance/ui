import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from '.'

import { StoryContainer } from '../../.storybook/components'

const meta: Meta<typeof Slider> = {
  title: 'Inputs & Controls/Slider',
  component: Slider,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=4435-2206',
    },
  },
  args: {
    defaultValue: 40,
    minLabel: 'min label',
    maxLabel: 'max label',
    marks: true,
    step: 5,
  },
  argTypes: {
    disabled: { control: { type: 'boolean' } },
    marks: { control: { type: 'boolean' } },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {
    marks: false,
  },
}

export const WithMarks: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'A mark at every intermediate step, centred under the thumb at that value.',
      },
    },
  },
  args: {
    min: 0,
    max: 14,
    step: 1,
    defaultValue: 7,
    marks: true,
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Amount',
    tooltip: 'How much to supply.',
    description: 'Drag to choose the share of your balance.',
    marks: false,
  },
  render: (args) => (
    <div style={{ maxWidth: 400 }}>
      <Slider {...args} />
    </div>
  ),
}

export const WithError: Story = {
  args: {
    label: 'Amount',
    error: 'Above the available limit',
    defaultValue: 90,
    marks: false,
  },
  render: (args) => (
    <div style={{ maxWidth: 400 }}>
      <Slider {...args} />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <StoryContainer gap={32}>
      <Slider defaultValue={40} minLabel='min label' maxLabel='max label' />
      <Slider
        defaultValue={40}
        disabled
        minLabel='min label'
        maxLabel='max label'
      />
    </StoryContainer>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Default and disabled.',
      },
    },
  },
}
