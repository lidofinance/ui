import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer, StorySection } from '../../.storybook/components'

import { Button } from '../button'
import { CtaBar } from '.'

const meta = {
  title: 'Buttons/FloatingActions/CtaBar',
  component: CtaBar,
  args: {
    title: 'EarnETH',
    detail: '5.12% APY',
    action: <Button size='small'>Deposit</Button>,
  },
  argTypes: {
    title: { control: { type: 'text' } },
    detail: { control: { type: 'text' } },
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=6550-14396',
    },
    docs: {
      description: {
        component:
          'Rounded surface bar with a title, a muted detail and a primary action. Up to 400px wide and fills a narrower parent. **Only for the `bar` slot of `FloatingActions`** (see Buttons/FloatingActions/FloatingActions): its look, width and layout are tuned for the floating row, so do not place it in the page flow. The stories below show it standalone only to demo its states.',
      },
    },
  },
} satisfies Meta<typeof CtaBar>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {}

export const WithoutDetail: Story = {
  args: { detail: undefined },
}

// 400px is the bar's max width; 320px is the design minimum for the page,
// which leaves about 280px for the bar beside the button.
const widths = [400, 280, 200] as const

export const Widths: Story = {
  render: (args) => (
    <StoryContainer>
      {widths.map((width) => (
        <StorySection key={width} title={`${width}px`}>
          <div style={{ width }}>
            <CtaBar {...args} />
          </div>
        </StorySection>
      ))}
    </StoryContainer>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The title and detail sit on one line and wrap to two when space runs out; text that still does not fit is truncated with an ellipsis. The action keeps its width (up to 132px).',
      },
    },
  },
}

export const LongText: Story = {
  args: {
    title: 'Lido Earn Strategy ETH Vault',
    detail: 'Up to 5.12% APY with daily rewards',
  },
  render: (args) => (
    <div style={{ width: 300 }}>
      <CtaBar {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Long titles and details are truncated with an ellipsis.',
      },
    },
  },
}
