import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer } from '../../.storybook/components'
import { RadioButton } from '.'

const meta: Meta<typeof RadioButton> = {
  title: 'Inputs & Controls/RadioButton',
  component: RadioButton,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=1725-3700',
    },
  },
  args: {
    label: 'Option',
  },
  argTypes: {
    disabled: { control: { type: 'boolean' } },
    error: { control: { type: 'text' } },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const Group: Story = {
  render: function Render() {
    const [value, setValue] = useState('a')

    return (
      <StoryContainer gap={16}>
        <RadioButton
          name='group'
          label='Option A'
          checked={value === 'a'}
          onChange={() => setValue('a')}
        />
        <RadioButton
          name='group'
          label='Option B'
          checked={value === 'b'}
          onChange={() => setValue('b')}
        />
        <RadioButton
          name='group'
          label='Option C'
          checked={value === 'c'}
          onChange={() => setValue('c')}
        />
      </StoryContainer>
    )
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Share a `name` and drive `checked`/`onChange` to form a group.',
      },
    },
  },
}

export const States: Story = {
  render: () => (
    <StoryContainer gap={16}>
      <RadioButton label='Unchecked' name='states-1' defaultChecked={false} />
      <RadioButton label='Checked' name='states-2' defaultChecked />
      <RadioButton aria-label='Without a label' name='states-3' />
      <RadioButton label='Disabled unchecked' name='states-4' disabled />
      <RadioButton
        label='Disabled checked'
        name='states-5'
        disabled
        defaultChecked
      />
    </StoryContainer>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Checked/unchecked, the label-less form (drop `label` and pass `aria-label` when the text lives elsewhere), and the two disabled states.',
      },
    },
  },
}

export const MultilineLabel: Story = {
  render: () => (
    <div
      style={{
        maxWidth: 320,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <RadioButton
        name='multiline-1'
        label='I have read and agree to the Terms of Use and the Privacy Policy, and I understand the risks involved'
      />
      <RadioButton
        name='multiline-2'
        label='I have read and agree to the Terms of Use and the Privacy Policy, and I understand the risks involved'
        error='Select an option to continue'
      />
      <RadioButton name='multiline-3' label='Single line' />
    </div>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'The circle sits on the first line of a wrapping label, with or without an error message.',
      },
    },
  },
}

export const Error: Story = {
  render: () => (
    <StoryContainer gap={16}>
      <RadioButton label='Styling only' name='error-1' error />
      <RadioButton
        label='I agree to the Terms of Use'
        name='error-2'
        error='Select an option to continue'
      />
    </StoryContainer>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`error` outlines the unchecked circle without `aria-invalid` (that belongs on the radiogroup); a checked radio keeps its fill. `true` is styling only, a node also renders the message below the label. For a group, pass `error` to each radio and put the message on the group `Field`.',
      },
    },
  },
}
