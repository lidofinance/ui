import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../button'
import { Steps } from './Steps'

const meta: Meta<typeof Steps> = {
  title: 'Navigation/Steps',
  component: Steps,
  tags: ['autodocs'],
  args: {
    current: 1,
    steps: [
      { label: 'Connect wallet' },
      { label: 'Add keys' },
      { label: 'Confirm bond' },
    ],
  },
  argTypes: {
    current: { control: { type: 'number', min: 0, max: 4 } },
    orientation: {
      control: { type: 'inline-radio' },
      options: ['auto', 'horizontal', 'vertical'],
    },
    onStepClick: { control: false },
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=5165-5316',
    },
    docs: {
      description: {
        component:
          'Wizard progress. In `auto` mode it is a row when its container is wide enough for all steps (about 160px per step) and a column below that. Pass `onStepClick` to let users go back to completed steps. The digit cross-fades to a check and the connector fills (slower) or drains (faster) as `current` changes; use `ClickablePreviousSteps` to check for flicker.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const TwoSteps: Story = {
  args: {
    current: 0,
    steps: [{ label: 'Upload deposit data' }, { label: 'Submit bond' }],
  },
}

export const FiveSteps: Story = {
  args: {
    current: 2,
    steps: [
      { label: 'Connect wallet' },
      { label: 'Choose bond' },
      { label: 'Upload keys' },
      { label: 'Sign transaction' },
      { label: 'Done' },
    ],
  },
}

export const ClickablePreviousSteps: Story = {
  render: function Render() {
    const steps = [
      { label: 'Connect wallet' },
      { label: 'Add keys' },
      { label: 'Confirm bond' },
      { label: 'Done' },
    ]
    const [current, setCurrent] = useState(2)
    return (
      <>
        <Steps steps={steps} current={current} onStepClick={setCurrent} />
        <p>Click a completed step to go back; use Next to advance.</p>
        <Button
          size='small'
          disabled={current === steps.length - 1}
          onClick={() => setCurrent(current + 1)}
        >
          Next
        </Button>
      </>
    )
  },
  parameters: {
    controls: { disable: true },
  },
}

export const LongLabels: Story = {
  render: function Render() {
    const steps = [
      { label: 'Acknowledgement' },
      { label: 'Choose operator type' },
      { label: 'Upload keys' },
      { label: 'Create Node Operator' },
    ]
    const [current, setCurrent] = useState(2)
    return (
      <div style={{ width: 700 }}>
        <Steps steps={steps} current={current} onStepClick={setCurrent} />
      </div>
    )
  },
  parameters: {
    controls: { disable: true },
  },
}

export const NarrowContainer: Story = {
  args: { current: 1 },
  render: function Render(args) {
    return (
      <div style={{ width: 280 }}>
        <Steps
          current={args.current}
          steps={[
            { label: 'Connect wallet' },
            { label: 'Add keys' },
            { label: 'Confirm bond' },
            { label: 'Done' },
          ]}
        />
      </div>
    )
  },
}

export const ForcedVertical: Story = {
  args: { orientation: 'vertical' },
}

export const ForcedHorizontal: Story = {
  args: { orientation: 'horizontal' },
  render: function Render(args) {
    return (
      // Focusable so the overflowing strip scrolls from the keyboard too.
      <div
        role='region'
        aria-label='Steps'
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        style={{ width: 280, overflowX: 'auto' }}
      >
        <Steps
          current={args.current}
          steps={args.steps}
          orientation='horizontal'
        />
      </div>
    )
  },
}
