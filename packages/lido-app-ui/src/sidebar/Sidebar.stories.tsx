import { useState } from 'react'

import { useArgs } from '@storybook/preview-api'
import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from '@storybook/test'

import { Button } from '../button'
import { Counter } from '../counter'
import {
  IconGear,
  IconCircleStar,
  IconComponent,
  IconDashboard,
  IconGem,
  IconKeyRound,
  IconListCheck,
} from '../icons'
import { Stack } from '../stack'
import { DRAWER_QUERY, Sidebar } from './Sidebar'
import { SidebarGroup } from './SidebarGroup'
import { SidebarInset } from './SidebarInset'
import { SidebarItem } from './SidebarItem'
import { SidebarLayout } from './SidebarLayout'
import { SidebarToggle } from './SidebarToggle'
import { useSidebar } from './SidebarContext'
import { useSidebarDrawer } from './useSidebarDrawer'
import { LOGO, TopBar, narrow } from './storyFixtures'

const menu = (
  <>
    <SidebarGroup label='Operator'>
      <SidebarItem href='#dashboard' icon={<IconDashboard />} active>
        Dashboard
      </SidebarItem>
      <SidebarItem href='#keys' icon={<IconKeyRound />}>
        Keys
      </SidebarItem>
      <SidebarItem
        href='#bond'
        icon={<IconCircleStar />}
        trailing={<Counter variant='error'>1</Counter>}
      >
        Bond &amp; Rewards
      </SidebarItem>
      <SidebarItem
        href='#settings'
        icon={<IconGear />}
        trailing={<Counter variant='default'>1</Counter>}
      >
        Settings
      </SidebarItem>
    </SidebarGroup>
    <SidebarGroup label='Protocol'>
      <SidebarItem href='#operators' icon={<IconComponent />}>
        My Operators
      </SidebarItem>
      <SidebarItem href='#surveys' icon={<IconListCheck />} disabled>
        Surveys
      </SidebarItem>
      <SidebarItem href='#validate' icon={<IconGem />} disabled>
        Validate with Lido
      </SidebarItem>
    </SidebarGroup>
  </>
)

const footer = (
  <Button variant='outline' size='small'>
    Contact support
  </Button>
)

const meta: Meta<typeof Sidebar> = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=5162-2304',
    },
    docs: {
      story: { inline: false, iframeHeight: 720 },
      description: {
        component:
          '296px navigation column with `logo`, grouped items and a `footer` slot. At `lg` and below it becomes an off-canvas drawer controlled by `open` / `onClose`. The height of content above the Sidebar (e.g. a banner) is measured automatically so the sticky Sidebar fits the viewport; an explicit `--lido-app-ui-sidebar-offset` on an ancestor still overrides it. In drawer mode, clicking a link closes the drawer unless `closeOnNavigate={false}`.',
      },
    },
  },
  argTypes: {
    onClose: { control: false },
  },
  args: {
    logo: LOGO,
    children: menu,
    footer,
    open: true,
    closeOnNavigate: true,
    labels: { close: 'Close menu', nav: 'Primary' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  // `open` only matters at the sidebar breakpoint and below (e.g. ~1000px docs iframes); `onClose` lets the `open` control reopen it.
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    return (
      <div style={{ display: 'flex', minHeight: '100dvh' }}>
        <Sidebar {...args} onClose={() => updateArgs({ open: false })} />
      </div>
    )
  },
  parameters: {
    docs: {
      source: { type: 'code' },
      description: { story: 'Desktop composition.' },
    },
  },
}

export const AtSidebarUp: Story = {
  ...Basic,
  tags: ['!autodocs'],
  globals: { viewport: { value: 'lg-up', isRotated: false } },
  parameters: {
    docs: { description: { story: 'At 1025px the sidebar is persistent.' } },
  },
}

export const AtSidebarDown: Story = {
  ...Basic,
  tags: ['!autodocs'],
  globals: { viewport: { value: 'lg-down', isRotated: false } },
  parameters: {
    docs: { description: { story: 'At 1024px it becomes a drawer.' } },
  },
}

export const MobileDrawer: Story = {
  render: () => (
    <SidebarLayout style={{ minHeight: '100dvh' }}>
      <Sidebar logo={LOGO}>{menu}</Sidebar>
      <SidebarInset style={{ padding: 12 }}>
        <TopBar>
          <SidebarToggle />
        </TopBar>
      </SidebarInset>
    </SidebarLayout>
  ),
  play: async ({ canvasElement }) => {
    if (!window.matchMedia(DRAWER_QUERY).matches) return
    const canvas = within(canvasElement)
    // Toggle is display:none until the viewport addon resizes the frame.
    await userEvent.click(
      await canvas.findByRole(
        'button',
        { name: 'Open menu' },
        { timeout: 3000 },
      ),
    )
    await expect(await canvas.findByRole('dialog')).toBeVisible()
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`SidebarLayout` wires `Sidebar` and `SidebarToggle` through context. At `lg` and below the sidebar slides in over a scrim; Escape, scrim click, the close button or following a link dismiss it. The play function opens it.',
      },
    },
  },
  globals: narrow,
}

export const LongMenu: Story = {
  render: () => (
    <SidebarLayout defaultOpen style={{ minHeight: '100dvh' }}>
      <Sidebar logo={LOGO} footer={footer}>
        {Array.from({ length: 4 }, (_, group) => (
          <SidebarGroup key={group} label={`Group ${group + 1}`}>
            {Array.from({ length: 8 }, (_, item) => (
              <SidebarItem
                key={item}
                href={`#${group}-${item}`}
                icon={<IconDashboard />}
              >
                Item {group + 1}.{item + 1}
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
      </Sidebar>
    </SidebarLayout>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'The menu scrolls while the logo row and footer stay pinned.',
      },
    },
  },
}

export const GroupWithoutLabel: Story = {
  render: () => (
    <SidebarLayout defaultOpen style={{ minHeight: '100dvh' }}>
      <Sidebar logo={LOGO}>
        <SidebarGroup>
          <SidebarItem href='#dashboard' icon={<IconDashboard />} active>
            Dashboard
          </SidebarItem>
          <SidebarItem href='#keys' icon={<IconKeyRound />}>
            Keys
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </SidebarLayout>
  ),
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '`label` on `SidebarGroup` is optional.' } },
  },
}

const SidebarStatus = () => {
  const sidebar = useSidebar()
  return (
    <Stack direction='row' align='center' gap={12}>
      <span>Drawer: {sidebar?.open ? 'open' : 'closed'}</span>
      <Button size='small' onClick={() => sidebar?.setOpen(true)}>
        Open drawer
      </Button>
    </Stack>
  )
}

export const ControlledLayout: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    return (
      <SidebarLayout
        open={open}
        onOpenChange={setOpen}
        style={{ minHeight: '100dvh' }}
      >
        <Sidebar logo={LOGO}>{menu}</Sidebar>
        <SidebarInset style={{ padding: 12, gap: 12 }}>
          <TopBar>
            <SidebarToggle />
          </TopBar>
          <SidebarStatus />
          <span>Controlled state: {String(open)}</span>
        </SidebarInset>
      </SidebarLayout>
    )
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '`SidebarLayout` with `open` / `onOpenChange`. Descendants read the same state through `useSidebar()`.',
      },
    },
  },
  globals: narrow,
}

export const WithDrawerHook: Story = {
  render: function Render() {
    const { sidebarProps, toggleProps } = useSidebarDrawer()
    return (
      <div style={{ display: 'flex', minHeight: '100dvh' }}>
        <Sidebar logo={LOGO} {...sidebarProps}>
          {menu}
        </Sidebar>
        <SidebarInset style={{ padding: 12 }}>
          <TopBar>
            <SidebarToggle {...toggleProps} />
          </TopBar>
        </SidebarInset>
      </div>
    )
  },
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Without `SidebarLayout`: `useSidebarDrawer()` returns props to spread onto `Sidebar` and `SidebarToggle`.',
      },
    },
  },
  globals: narrow,
}

export const KeepOpenOnNavigate: Story = {
  render: () => (
    <SidebarLayout style={{ minHeight: '100dvh' }}>
      <Sidebar logo={LOGO} closeOnNavigate={false}>
        {menu}
      </Sidebar>
      <SidebarInset style={{ padding: 12 }}>
        <TopBar>
          <SidebarToggle />
        </TopBar>
      </SidebarInset>
    </SidebarLayout>
  ),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'With `closeOnNavigate={false}` the drawer stays open after following a link.',
      },
    },
  },
  globals: narrow,
}
