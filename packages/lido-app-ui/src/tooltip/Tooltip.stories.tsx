import type { Meta, StoryObj } from '@storybook/react'

import { StorySection } from '../../.storybook/components'
import { Button } from '../button'
import { IconInfo } from '../icons'
import { Tooltip } from '.'

const meta: Meta<typeof Tooltip> = {
  title: 'Feedback & Overlays/Tooltip',
  component: Tooltip,
  args: {
    content: 'Annual percentage yield, net of protocol fees.',
    position: 'top',
    width: 320,
    children: <IconInfo />,
    // A non-interactive trigger needs tabIndex and a name to be reachable from the keyboard.
    tabIndex: 0,
    role: 'img',
    'aria-label': 'More info',
  },
  argTypes: {
    position: {
      options: [
        'top',
        'right',
        'bottom',
        'left',
        'top-left',
        'top-right',
        'bottom-left',
        'bottom-right',
        'top-start',
        'top-end',
        'bottom-start',
        'bottom-end',
      ],
      control: { type: 'select' },
    },
    width: { control: { type: 'number' } },
    openDelay: { control: { type: 'number' } },
    closeDelay: { control: { type: 'number' } },
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=1775-6421',
    },
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Rest the pointer on the trigger (opens after 400ms) or tab to it (opens at once). On touch, tap a non-interactive trigger to toggle (taps on buttons and links just run their action); tap elsewhere or press Escape to close.',
      },
    },
  },
}

export const Delays: Story = {
  render: () => (
    <StorySection title='Default, Instant, Slow' style={{ gap: 40 }}>
      <Tooltip content='Opens after 400ms.'>
        <Button variant='outline' size='small'>
          Default
        </Button>
      </Tooltip>
      <Tooltip content='Opens at once.' openDelay={0}>
        <Button variant='outline' size='small'>
          Instant
        </Button>
      </Tooltip>
      <Tooltip content='Opens after 1000ms.' openDelay={1000}>
        <Button variant='outline' size='small'>
          Slow
        </Button>
      </Tooltip>
    </StorySection>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`openDelay` is the hover rest time before opening (default 400ms, `0` for instant); `closeDelay` is the grace period after the pointer leaves (default 100ms). Focus and tap always open at once.',
      },
    },
  },
}

const positionGroups = [
  { title: 'Sides', positions: ['top', 'right', 'bottom', 'left'] },
  {
    title: 'Corners: bubble sits diagonally off the anchor',
    positions: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
  },
  {
    title: 'Edge-aligned: bubble edge lines up with the anchor edge',
    positions: ['top-start', 'top-end', 'bottom-start', 'bottom-end'],
  },
] as const

export const Positions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {positionGroups.map(({ title, positions }) => (
        <StorySection key={title} title={title} style={{ gap: 40 }}>
          {positions.map((position) => (
            <Tooltip
              key={position}
              position={position}
              content={position}
              width={160}
            >
              <IconInfo />
            </Tooltip>
          ))}
        </StorySection>
      ))}
    </div>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'All twelve anchors, hover each icon; the bubble names its own position. Corners hang diagonally off the anchor, `start`/`end` keep the bubble above or below it with one edge aligned. With room on every side none of them need to flip; see `NearViewportEdge` for that.',
      },
    },
  },
}

export const RichContent: Story = {
  args: {
    width: 320,
    content: (
      <>
        <p
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: 16,
            lineHeight: '28px',
          }}
        >
          Your key got a strike
        </p>
        <div>
          <p style={{ margin: '0 0 8px' }}>
            The following keys got strikes for low performance during the latest
            monitoring frame (Nov 12 — Dec 12):
          </p>
          <ul style={{ margin: 0, paddingLeft: 21 }}>
            <li>0x1234...0982</li>
            <li>0x1234...0982</li>
          </ul>
        </div>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'The bubble stacks arbitrary content in a column with an 8px gap — pass a title plus a paragraph/list as `content` for richer bubbles like this one.',
      },
    },
  },
}

export const ClippedAncestor: Story = {
  render: () => (
    <div
      style={{
        width: 160,
        height: 80,
        overflow: 'clip',
        border: '1px dashed rgba(255, 255, 255, 0.3)',
        borderRadius: 8,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        padding: 12,
      }}
    >
      <Tooltip
        position='bottom-right'
        content="Portaled to document.body, so this card's overflow: clip can't cut it off."
      >
        <IconInfo />
      </Tooltip>
    </div>
  ),
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        story:
          "The dashed box clips its own overflow, and the trigger sits right at its bottom-right corner — exactly where a non-portaled bubble would get cut off. Hover it: the bubble still renders in full outside the box, because it's portaled to `document.body` instead of being laid out inside the clipping ancestor.",
      },
    },
  },
}

export const NearViewportEdge: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <Tooltip
        position='top-left'
        content='Flips and slides so it stays inside the viewport, even right at the edge.'
      >
        <IconInfo />
      </Tooltip>
      <Tooltip
        position='top-right'
        content='Flips and slides so it stays inside the viewport, even right at the edge.'
      >
        <IconInfo />
      </Tooltip>
    </div>
  ),
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Triggers pinned to the left and right edges of the canvas — the bubble adjusts itself instead of overflowing.',
      },
    },
  },
}

export const FocusableTriggers: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Tooltip
        content='Applies to both buttons in the group.'
        position='bottom'
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant='outline' size='small'>
            Pause
          </Button>
          <Button variant='outline' size='small'>
            Resume
          </Button>
        </div>
      </Tooltip>
      <Tooltip
        content='Stays open while the button keeps focus.'
        position='bottom'
      >
        <Button variant='outline' size='small'>
          Focus me
        </Button>
      </Tooltip>
    </div>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Tab from the first button to the second: the bubble stays open. Click "Focus me", then move the mouse away: it stays open until focus leaves.',
      },
    },
  },
}

export const Disabled: Story = {
  render: () => (
    <Tooltip content='Never shown.' disabled>
      <Button variant='outline' size='small'>
        Hover or focus me
      </Button>
    </Tooltip>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`disabled` suppresses the bubble while keeping the wrapper in place, so the trigger never remounts when the tooltip is toggled.',
      },
    },
  },
}
