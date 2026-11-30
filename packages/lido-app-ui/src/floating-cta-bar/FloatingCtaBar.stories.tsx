import { type ReactNode, useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer, StorySection } from '../../.storybook/components'

import { Accordion } from '../accordion'
import { Button } from '../button'
import { Card } from '../card'
import { Drawer } from '../drawer'
import { Footer } from '../footer'
import { Layout, Main, PageContent } from '../page-layout'
import { faqItems, sections } from '../recipes/fixtures'
import { Typography } from '../typography'
import { FloatingCtaBar } from '.'

const meta = {
  title: 'Buttons/FloatingCtaBar',
  component: FloatingCtaBar,
  args: {
    title: 'EarnETH',
    detail: '5.12% APY',
    action: <Button size='small'>Deposit</Button>,
    showCta: true,
  },
  argTypes: {
    title: { control: { type: 'text' } },
    detail: { control: { type: 'text' } },
    faqIcon: { control: false },
    faqLabel: { table: { defaultValue: { summary: 'FAQ' } } },
    faqRef: { control: false },
    faqHref: { control: { type: 'text' } },
    showCta: { type: 'boolean', table: { defaultValue: { summary: 'true' } } },
    bottomOffset: {
      control: { type: 'number', min: 0, step: 4 },
      table: { defaultValue: { summary: '20' } },
    },
    mobileBottomOffset: {
      control: { type: 'number', min: 0, step: 4 },
      table: { defaultValue: { summary: '12' } },
    },
  },
  render: (args, { viewMode }) => (
    <DemoPage inDocs={viewMode === 'docs'}>
      <FloatingCtaBar {...args} />
    </DemoPage>
  ),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=6191-2861',
    },
    docs: {
      description: {
        component:
          "Floating bar with a title, a muted detail and a primary action, next to the FAQ button at the viewport's bottom-right. Above 600px the bar (up to 400px) is centred on the page; at 600px and below it fills the row beside the button. Floats and stops above the `Footer`. Without `title` and `action` it is the FAQ button alone and replaces the deprecated `Fab`.",
      },
    },
  },
} satisfies Meta<typeof FloatingCtaBar>

export default meta
type Story = StoryObj<typeof meta>

// Docs render stories inline (iframe stories ignore the Controls block), so there
// the page gets its own scroll box for the bar to stick to.
const DemoPage = ({
  children,
  before,
  inDocs,
}: {
  children: ReactNode
  before?: ReactNode
  inDocs?: boolean
}) => {
  const page = (
    <Layout>
      <Main>
        <PageContent>
          {before}
          {sections}
        </PageContent>
      </Main>
      {children}
      <Footer aside={<Typography variant='caption'>Demo footer</Typography>} />
    </Layout>
  )

  return inDocs ? (
    <div style={{ height: 360, overflowY: 'auto' }}>{page}</div>
  ) : (
    page
  )
}

export const Basic: Story = {}

export const WithoutCta: Story = {
  args: { showCta: false },
  parameters: {
    docs: {
      description: {
        story:
          'With `showCta={false}` only the FAQ button stays, in the same spot, so the bar can come and go without the button moving.',
      },
    },
  },
}

export const FaqOnly: Story = {
  args: { title: undefined, detail: undefined, action: undefined },
  parameters: {
    controls: { exclude: ['title', 'detail', 'action', 'showCta'] },
    docs: {
      description: {
        story:
          'Without `title` and `action` it is the FAQ button alone: the replacement for the deprecated `Fab`. Migrate `<Fab icon={<IconQuestion />} aria-label=\'FAQ\' onClick={open} ref={ref} />` to `<FloatingCtaBar onFaqClick={open} faqRef={ref} />` (the icon and label default to `IconQuestion` and "FAQ"); `href` becomes `faqHref`, `bottomOffset` and `mobileBottomOffset` stay as they are.',
      },
    },
  },
}

export const FaqDrawer: Story = {
  render: function Render(args, { viewMode }) {
    const [open, setOpen] = useState(false)
    const faqRef = useRef<HTMLButtonElement>(null)

    return (
      <DemoPage inDocs={viewMode === 'docs'}>
        <FloatingCtaBar
          {...args}
          faqRef={faqRef}
          onFaqClick={() => setOpen(true)}
        />
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title='FAQ'
          width={500}
          returnFocusTo={faqRef}
        >
          <div>
            {faqItems.map(({ question, answer }, index) => (
              <Accordion
                key={question}
                title={question}
                border={index < faqItems.length - 1}
              >
                <Typography variant='body'>{answer}</Typography>
              </Accordion>
            ))}
          </div>
        </Drawer>
      </DemoPage>
    )
  },
  parameters: {
    controls: { exclude: ['onFaqClick', 'faqRef', 'faqHref'] },
    docs: {
      description: {
        story:
          "The FAQ button opens a right-side `Drawer` of FAQ `Accordion`s: keep the open state next to the bar, open it from `onFaqClick` and pass `faqRef` to the drawer's `returnFocusTo`, because Safari does not focus a clicked button and focus would otherwise fall back to `<body>` on close. Full app shell: Recipes/FAQ Drawer.",
      },
    },
  },
}

export const ShowOnScroll: Story = {
  render: function Render(args, { viewMode }) {
    const formRef = useRef<HTMLDivElement>(null)
    const [formVisible, setFormVisible] = useState(true)

    useEffect(() => {
      const form = formRef.current
      if (!form) return
      const observer = new IntersectionObserver(([entry]) =>
        setFormVisible(entry.isIntersecting),
      )
      observer.observe(form)
      return () => observer.disconnect()
    }, [])

    return (
      <DemoPage
        inDocs={viewMode === 'docs'}
        before={
          <div ref={formRef} id='deposit-form'>
            <Card gap={16}>
              <Typography variant='h3'>Deposit form</Typography>
              <Typography variant='body'>
                Scroll down: the bar shows once this form leaves the screen.
              </Typography>
            </Card>
          </div>
        }
      >
        <FloatingCtaBar
          {...args}
          showCta={!formVisible}
          action={
            <Button size='small' href='#deposit-form'>
              Deposit
            </Button>
          }
        />
      </DemoPage>
    )
  },
  parameters: {
    controls: { exclude: ['showCta', 'action'] },
    docs: {
      description: {
        story:
          'In Earn the bar shows once the deposit form scrolls out of view, and Deposit takes the user back to the form. Drive `showCta` from an `IntersectionObserver` on the form.',
      },
    },
  },
}

export const BottomOffset: Story = {
  args: { bottomOffset: 96, mobileBottomOffset: 72 },
  parameters: {
    docs: {
      description: {
        story:
          '`bottomOffset` lifts the bar, e.g. above a cookie banner; `mobileBottomOffset` overrides it at 600px and below.',
      },
    },
  },
}

// Same container widths as the Figma "Responsive examples"; 320px is the design minimum.
const containerWidths = [1200, 601, 390, 320] as const

export const ContainerWidths: Story = {
  render: (args) => (
    <StoryContainer>
      {containerWidths.map((width) => (
        <StorySection key={width} title={`${width}px`}>
          {/* a scrolling demo page: the bar sticks to its bottom over short cards */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxSizing: 'border-box',
              width,
              height: 200,
              padding: 16,
              overflowY: 'auto',
              borderRadius: 16,
              background:
                'light-dark(var(--lido-app-ui-palette-gray-300), var(--lido-app-ui-palette-black-a900))',
            }}
          >
            {[1, 2, 3].map((panel) => (
              <Card key={panel} padding={20} gap={4}>
                <Typography variant='body'>Content panel {panel}</Typography>
                <Typography variant='caption'>Scrolls under the bar</Typography>
              </Card>
            ))}
            <FloatingCtaBar {...args} />
          </div>
        </StorySection>
      ))}
    </StoryContainer>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The layout follows the width of its container, not the viewport: at 600px and below the bar stops centring and fills the row next to the FAQ button. At the 320px minimum the title and detail wrap to two lines.',
      },
    },
  },
}
