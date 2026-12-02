import { type ReactNode, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { Accordion } from '../accordion'
import { Button } from '../button'
import { Card } from '../card'
import { CtaBar } from '../cta-bar'
import { Drawer } from '../drawer'
import { Footer } from '../footer'
import { IconButton } from '../icon-button'
import { IconQuestion } from '../icons'
import { Layout, Main, PageContent } from '../page-layout'
import { faqItems, sections } from '../recipes/fixtures'
import { Typography } from '../typography'
import { FloatingActions } from '.'

// Story-only fixtures: the button and the bar as consumers write them.
const faqButton = (
  <IconButton variant='surface' icon={<IconQuestion />} aria-label='FAQ' />
)
const earnBar = (
  <CtaBar
    title='EarnETH'
    detail='5.12% APY'
    action={<Button size='small'>Deposit</Button>}
  />
)

const meta = {
  title: 'Buttons/FloatingActions/FloatingActions',
  component: FloatingActions,
  args: {
    button: faqButton,
    bar: earnBar,
  },
  argTypes: {
    bottomOffset: {
      control: 'object',
      table: { defaultValue: { summary: '{ base: 20, smDown: 12 }' } },
    },
  },
  render: (args) => (
    <DemoPage>
      <FloatingActions {...args} />
    </DemoPage>
  ),
  // the bar shows at 1024px and below by default
  globals: { viewport: { value: 'lg-down' } },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/1SFw8VIyvedXmg9s4vCinh/Interface-Design-System?node-id=6191-2861',
    },
    docs: {
      // the layout follows the viewport, so docs render each story in its own frame,
      // sized to fit the 280px demo box with Storybook's chrome (body 2 × 16, theme
      // switcher 52, decorator padding 2 × 20, box border 2): only the box scrolls
      story: { inline: false, height: '406px' },
      description: {
        component:
          "Floating row at the viewport's bottom that stops above the `Footer`: a bar (`bar`, usually a `CtaBar`) and a round button (`button`, a surface `IconButton`, usually the FAQ opener) at the right, on the bar's vertical centre. The layout follows the viewport width: by default the bar shows only at 1024px and below (tablet and mobile) and wider screens get the button alone; `barOnAllScreens` shows it everywhere. Above 600px the bar is centred on the page; at 600px and below it sits at the start of the row beside the button. To show the bar only part of the time, pass `hideBarWhileVisible`: the bar fades in and out but keeps its space, so the button never moves. With only `button` it replaces the deprecated `Fab`.",
      },
    },
  },
} satisfies Meta<typeof FloatingActions>

export default meta
type Story = StoryObj<typeof meta>

// The demo page scrolls inside its own short, outlined box, so it is clear what
// scrolls; the bar sticks to the box's bottom. Overscroll does not spill to the page.
const DemoPage = ({
  children,
  before,
}: {
  children: ReactNode
  before?: ReactNode
}) => (
  <div
    style={{
      height: 280,
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      border: '1px solid var(--lido-app-ui-color-border-default)',
      borderRadius: 16,
    }}
  >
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
  </div>
)

export const Basic: Story = {}

export const ButtonOnly: Story = {
  args: { bar: undefined },
  parameters: {
    docs: {
      description: {
        story:
          "Without a bar only the button stays, in the same spot as the deprecated `Fab`. This is its replacement: migrate `<Fab icon={<IconQuestion />} aria-label='FAQ' onClick={open} />` to `<FloatingActions button={<IconButton variant='surface' icon={<IconQuestion />} aria-label='FAQ' onClick={open} />} />`; every `IconButton` prop (`href`, `target`, `ref`, `disabled`...) goes on the button, `bottomOffset` stays on the wrapper and takes the mobile value too: `bottomOffset={96} mobileBottomOffset={72}` becomes `bottomOffset={{ base: 96, smDown: 72 }}`.",
      },
    },
  },
}

export const FaqDrawer: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    const faqRef = useRef<HTMLButtonElement>(null)

    return (
      <DemoPage>
        <FloatingActions
          {...args}
          button={
            <IconButton
              ref={faqRef}
              variant='surface'
              icon={<IconQuestion />}
              aria-label='FAQ'
              onClick={() => setOpen(true)}
            />
          }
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
    docs: {
      description: {
        story:
          "The FAQ button opens a right-side `Drawer` of FAQ `Accordion`s: keep the open state next to the row, open it from the button's `onClick` and pass the button's `ref` to the drawer's `returnFocusTo`, because Safari does not focus a clicked button and focus would otherwise fall back to `<body>` on close. Full app shell: Recipes/FAQ Drawer.",
      },
    },
  },
}

export const ShowOnScroll: Story = {
  render: function Render(args) {
    const formRef = useRef<HTMLDivElement>(null)

    return (
      <DemoPage
        before={
          <div ref={formRef} id='deposit-form'>
            <Card gap={16}>
              <Typography variant='h2'>🎩 Deposit form</Typography>
              <Typography variant='body'>
                Scroll down: the bar shows once this form leaves the screen.
              </Typography>
            </Card>
          </div>
        }
      >
        <FloatingActions
          {...args}
          hideBarWhileVisible={formRef}
          bar={
            <CtaBar
              title='EarnETH'
              detail='5.12% APY'
              action={
                <Button size='small' href='#deposit-form'>
                  Deposit
                </Button>
              }
            />
          }
        />
      </DemoPage>
    )
  },
  parameters: {
    docs: {
      description: {
        story:
          "In Earn the bar shows once the deposit form scrolls out of view, and Deposit takes the user back to the form. Pass the form's ref to `hideBarWhileVisible`: the bar fades out while the form is on screen and keeps its space, so the button does not move. Rendering `bar` conditionally works too, but then the button shifts to the bar's centre whenever it appears.",
      },
    },
  },
}

export const BottomOffset: Story = {
  args: { bottomOffset: { base: 96, smDown: 72 } },
  parameters: {
    docs: {
      description: {
        story:
          '`bottomOffset` lifts the row, e.g. above a cookie banner. Pass a responsive object for a different value on mobile: `{ base: 96, smDown: 72 }`.',
      },
    },
  },
}

export const Desktop: Story = {
  globals: { viewport: { value: 'px1440' } },
  parameters: {
    docs: {
      description: {
        story:
          'Above 1024px the bar is hidden by default and only the button stays, in its `Fab` spot. In these docs the frame is narrower than that, so open the story on its own to see it.',
      },
    },
  },
}

export const BarOnAllScreens: Story = {
  args: { barOnAllScreens: true },
  globals: { viewport: { value: 'px1440' } },
  parameters: {
    docs: {
      description: {
        story:
          '`barOnAllScreens` keeps the bar on desktop too, centred on the page.',
      },
    },
  },
}

export const Mobile: Story = {
  globals: { viewport: { value: 'px375' } },
  parameters: {
    docs: {
      description: {
        story:
          'The layout follows the viewport width, not the container: at 600px and below the bar stops centring and sits next to the button, and the inset drops to 12px. At narrow widths the title and detail wrap to two lines. Open the story on its own (or switch the toolbar viewport) to see it: in these docs it renders at the frame width.',
      },
    },
  },
}
