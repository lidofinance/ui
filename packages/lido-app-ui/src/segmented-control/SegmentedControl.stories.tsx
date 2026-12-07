import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import {
  ContainerWidths,
  StoryContainer,
  StorySection,
} from '../../.storybook/components'
import { SegmentedControl, type SegmentItem } from '.'

const items: SegmentItem[] = [
  { value: 'supply', label: 'Supply' },
  { value: 'withdraw', label: 'Withdraw' },
  { value: 'borrow', label: 'Borrow' },
]

const meta: Meta<typeof SegmentedControl> = {
  title: 'Navigation/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=4008-11488',
    },
  },
  args: {
    items,
    value: 'supply',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: function Render() {
    const [value, setValue] = useState('supply')
    return <SegmentedControl items={items} value={value} onChange={setValue} />
  },
  parameters: {
    docs: {
      description: {
        story:
          'Click through the segments to watch the pill slide. A ref points at the selected segment, so form libraries can focus it on a validation error.',
      },
    },
  },
}

const itemsWithDisabled: SegmentItem[] = [
  ...items,
  { value: 'repay', label: 'Repay', disabled: true },
]

export const Variants: Story = {
  render: function Render() {
    const [value, setValue] = useState('supply')
    const [disabledValue, setDisabledValue] = useState('supply')
    const [ghostValue, setGhostValue] = useState('supply')
    const [ghostDisabledValue, setGhostDisabledValue] = useState('supply')

    return (
      <StoryContainer>
        <StorySection title='Default'>
          <SegmentedControl items={items} value={value} onChange={setValue} />
          <SegmentedControl
            items={itemsWithDisabled}
            value={disabledValue}
            onChange={setDisabledValue}
          />
        </StorySection>
        <StorySection title='Ghost'>
          <SegmentedControl
            variant='ghost'
            items={items}
            value={ghostValue}
            onChange={setGhostValue}
          />
          <SegmentedControl
            variant='ghost'
            items={itemsWithDisabled}
            value={ghostDisabledValue}
            onChange={setGhostDisabledValue}
          />
        </StorySection>
      </StoryContainer>
    )
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Default has a grey track; ghost has no track or border and the active pill uses the pressed surface tone. Each variant is shown plain and with an unavailable segment, which stays visible but cannot take focus.',
      },
    },
  },
}

export const NarrowContainers: Story = {
  render: function Render() {
    const [value, setValue] = useState('supply')
    return (
      <ContainerWidths>
        <SegmentedControl items={items} value={value} onChange={setValue} />
      </ContainerWidths>
    )
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Segments fill the width and truncate long labels.',
      },
    },
  },
}
