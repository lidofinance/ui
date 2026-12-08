import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'

import { StoryContainer, StorySection } from '../../.storybook/components'
import { IconArrowLeft, IconArrowRight } from '../icons'
import { TextLink, type TextLinkProps } from '.'

const meta: Meta<typeof TextLink> = {
  title: 'Buttons/TextLink',
  component: TextLink,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=1775-19385',
    },
  },
  args: {
    children: 'View on Explorer',
    href: 'https://etherscan.io',
    variant: 'primary',
  },
  argTypes: {
    children: { control: { type: 'text' } },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
    },
    size: {
      control: { type: 'select' },
      options: ['body', 'inherit'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
// A union of props breaks `StoryObj<typeof meta>` (args collapse to never).
type Story = StoryObj<TextLinkProps>

export const Basic: Story = {}

export const Variants: Story = {
  render: () => (
    <StoryContainer>
      <StorySection title='Primary'>
        <TextLink href='/'>Same-tab link</TextLink>
        <TextLink href='https://etherscan.io'>External link</TextLink>
      </StorySection>
      <StorySection title='Secondary'>
        <TextLink href='https://lido.fi' variant='secondary'>
          Secondary link
        </TextLink>
      </StorySection>
      <StorySection title='With icon'>
        <TextLink href='https://etherscan.io' icon={<IconArrowRight />}>
          Primary
        </TextLink>
        <TextLink
          href='https://etherscan.io'
          variant='secondary'
          icon={<IconArrowRight />}
        >
          Secondary
        </TextLink>
      </StorySection>
      <StorySection title='Leading icon / Back'>
        <TextLink href='/' iconLeft={<IconArrowLeft />}>
          Back
        </TextLink>
        <TextLink href='/' variant='secondary' iconLeft={<IconArrowLeft />}>
          Back
        </TextLink>
      </StorySection>
      <StorySection title='Disabled'>
        <TextLink href='https://etherscan.io' disabled>
          Primary
        </TextLink>
        <TextLink href='https://etherscan.io' variant='secondary' disabled>
          Secondary
        </TextLink>
        <TextLink
          href='https://etherscan.io'
          icon={<IconArrowRight />}
          disabled
        >
          With icon
        </TextLink>
      </StorySection>
    </StoryContainer>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Same-tab and absolute URL (new tab) links, secondary, trailing `icon`, leading `iconLeft` (back links) and disabled. Icons take the link colour through `currentColor`.',
      },
    },
  },
}

export const InText: Story = {
  render: () => (
    <p
      style={{
        width: 200,
        margin: 0,
        font: '12px/20px sans-serif',
      }}
    >
      Read the{' '}
      <TextLink href='https://lido.fi/terms-of-use' size='inherit'>
        Terms of Use and the long Privacy Notice
      </TextLink>{' '}
      before you continue.
    </p>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`size="inherit"` lets the link take the paragraph font and wrap with the text.',
      },
    },
  },
}

export const AsButton: Story = {
  render: () => (
    <StorySection>
      <TextLink onClick={fn()}>Show all keys</TextLink>
      <TextLink variant='secondary' onClick={fn()}>
        Reset filters
      </TextLink>
      <TextLink onClick={fn()} icon={<IconArrowRight />}>
        Open details
      </TextLink>
      <TextLink onClick={fn()} disabled>
        Disabled
      </TextLink>
    </StorySection>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Without `href` TextLink renders a `<button type="button">` for in-page actions (open a modal, expand a list); same look as the link.',
      },
    },
  },
}
