import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer, StorySection } from '../../.storybook/components'
import { Button } from '../button'
import { StatItem } from '../stat-item'
import { Body } from '../typography'
import { ProgressBar } from './ProgressBar'
import { ProgressBarLegendMark } from './ProgressBarLegendMark'

const meta: Meta<typeof ProgressBar> = {
  title: 'Content & Data/ProgressBar',
  component: ProgressBar,
  subcomponents: { ProgressBarLegendMark },
  args: { 'aria-label': 'Usage' },
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=6085-1127',
    },
    docs: {
      description: {
        component:
          'Fills its container. Thin track showing one or more value segments against a max, with an optional limit marker and a hatched over-limit indicator.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: { value: 62, max: 100 },
  render: (args) => (
    <div style={{ width: 320 }}>
      <ProgressBar {...args} />
    </div>
  ),
}

export const Segments: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ProgressBar
        aria-label='Usage'
        max={452}
        segments={[
          { value: 263, color: 'success' },
          { value: 134, color: 'active' },
          { value: 53, color: 'light-blue' },
        ]}
      />
    </div>
  ),
  parameters: { controls: { disable: true } },
}

export const WithLimit: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ProgressBar
        aria-label='Usage'
        max={100}
        limit={70}
        segments={[
          { value: 40, color: 'active' },
          { value: 20, color: 'info' },
        ]}
      />
    </div>
  ),
  parameters: { controls: { disable: true } },
}

export const OverLimit: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ProgressBar
        aria-label='Usage'
        max={100}
        limit={60}
        segments={[{ value: 85, color: 'active' }]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The portion of a segment beyond `limit` renders hatched.',
      },
    },
    controls: { disable: true },
  },
}

export const ForcedOverLimit: Story = {
  args: { value: 40, overLimit: true },
  render: (args) => (
    <div style={{ width: 320 }}>
      <ProgressBar {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '`overLimit` hatches the bar regardless of `limit`.',
      },
    },
  },
}

export const NeverHatched: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ProgressBar
        aria-label='Usage'
        max={100}
        limit={50}
        overLimit={false}
        segments={[
          { value: 40, color: 'success' },
          { value: 30, color: 'info' },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'With `overLimit={false}` segments past `limit` keep their own colour; the marker still renders.',
      },
    },
    controls: { disable: true },
  },
}

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: 400, display: 'flex', alignItems: 'center', gap: 12 }}>
      <ProgressBar aria-label='Usage' value={75} />
      <Body color='secondary'>75%</Body>
    </div>
  ),
  parameters: { controls: { disable: true } },
}

export const WithLegend: Story = {
  render: () => (
    <div style={{ width: 480, display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 24 }}>
        <StatItem
          size='xsmall'
          align='left'
          titleIcon={<ProgressBarLegendMark color='success' />}
          label='Active'
          value='312'
          subValue='107 keys'
        />
        <StatItem
          size='xsmall'
          align='left'
          titleIcon={<ProgressBarLegendMark color='info' />}
          label='Depositable'
          value='94'
          subValue='41 keys'
        />
        <StatItem
          size='xsmall'
          align='left'
          titleIcon={<ProgressBarLegendMark variant='limit' />}
          label='TSA'
          value='350'
        />
      </div>
      <ProgressBar
        aria-label='Keys'
        max={452}
        limit={350}
        overLimit={false}
        segments={[
          { value: 312, color: 'success' },
          { value: 94, color: 'info' },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`ProgressBarLegendMark` reuses the bar colour classes, so legend dots never drift from the segments. Put it in a `StatItem` `titleIcon`.',
      },
    },
    controls: { disable: true },
  },
}

export const Sizes: Story = {
  render: () => (
    <StoryContainer gap={24} style={{ width: 320 }}>
      <StorySection title='Default (8px)' row={false}>
        <ProgressBar aria-label='Usage' value={70} size='default' />
      </StorySection>
      <StorySection title='Large (16px)' row={false}>
        <ProgressBar aria-label='Usage' value={70} size='large' />
      </StorySection>
      <StorySection title='Large, segments + limit' row={false}>
        <ProgressBar
          aria-label='Usage'
          max={100}
          limit={50}
          overLimit={false}
          size='large'
          segments={[
            { value: 40, color: 'success' },
            { value: 30, color: 'info' },
          ]}
        />
      </StorySection>
      <StorySection title='Large, over limit' row={false}>
        <ProgressBar
          aria-label='Usage'
          max={100}
          limit={60}
          size='large'
          segments={[{ value: 85, color: 'active' }]}
        />
      </StorySection>
      <StorySection title='Small (4px, legacy)' row={false}>
        <ProgressBar
          aria-label='Usage (deprecated small)'
          value={70}
          size='small'
        />
      </StorySection>
    </StoryContainer>
  ),
  parameters: { controls: { disable: true } },
}

export const Animated: Story = {
  render: () => {
    const [value, setValue] = useState(30)
    const [limit, setLimit] = useState(60)
    return (
      <div style={{ width: 320, display: 'grid', gap: 16 }}>
        <ProgressBar aria-label='Usage' value={value} limit={limit} />
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            size='small'
            variant='outline'
            onClick={() => setValue((v) => (v >= 90 ? 10 : v + 30))}
          >
            Change value
          </Button>
          <Button
            size='small'
            variant='outline'
            onClick={() => setLimit((l) => (l === 60 ? 40 : 60))}
          >
            Change limit
          </Button>
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          'Value, limit marker and over-limit state transition on change; nothing animates on first render.',
      },
    },
    controls: { disable: true },
  },
}
