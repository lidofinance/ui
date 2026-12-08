import type { Meta, StoryObj } from '@storybook/react'
import { Accordion } from '.'

import { ContainerWidths, StoryContainer } from '../../.storybook/components'

const meta: Meta<typeof Accordion> = {
  title: 'Content & Data/Accordion',
  component: Accordion,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=4463-2024',
    },
  },
  args: {
    title: 'What is Lido?',
    border: true,
    defaultExpanded: false,
    children:
      'Lido is the name of a family of open-source peer-to-system software tools deployed and functioning on the Ethereum blockchain network. The software enables users to mint transferable utility tokens, which receive rewards linked to the related validation activities of writing data to the blockchain, while the tokens can be used in other on-chain activities.',
  },
  argTypes: {
    title: { control: { type: 'text' } },
    border: { control: { type: 'boolean' } },
    defaultExpanded: { control: { type: 'boolean' } },
    expanded: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const List: Story = {
  render: (args) => (
    <StoryContainer gap={0} style={{ width: 540 }}>
      <Accordion
        {...args}
        title={args.title ?? 'What is Lido?'}
        defaultExpanded
      />
      <Accordion {...args} title='What is stETH?' />
      <Accordion {...args} title='How do rewards work?' />
      <Accordion {...args} title='Is it safe?' border={false} />
    </StoryContainer>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Stacked accordions with no gap — each divider comes from the accordion below it, so the last item drops `border`.',
      },
    },
  },
}

export const NarrowContainers: Story = {
  render: (args) => (
    <ContainerWidths>
      <Accordion
        {...args}
        title='How do rewards and withdrawals work for node operators?'
        defaultExpanded
      />
    </ContainerWidths>
  ),
  parameters: {
    controls: { disable: true },
    layout: 'padded',
    docs: {
      description: {
        story: 'Long titles wrap inside the accordion at narrow widths.',
      },
    },
  },
}
