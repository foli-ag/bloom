import { For } from "solid-js"
import { expect, fn, userEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "storybook-solidjs-vite"
import { Button } from "../button/index.js"
import { settled } from "../foundations/settled.js"
import { Steps } from "./index.js"

const steps = [
  { name: "Parcelle", ask: "Sur quelle parcelle avez-vous traité ?" },
  { name: "Produit", ask: "Quel produit, à quelle dose ?" },
  { name: "Récapitulatif", ask: "Vérifiez avant d'enregistrer." },
]

function Intervention(props: Partial<Steps.RootProps>) {
  return (
    <Steps.Root count={steps.length} class="w-[min(36rem,100%)]" {...props}>
      <Steps.List>
        <For each={steps}>{(step, index) => <Steps.Item index={index()}>{step.name}</Steps.Item>}</For>
      </Steps.List>
      <For each={steps}>
        {(step, index) => (
          <Steps.Content index={index()}>
            <p>{step.ask}</p>
          </Steps.Content>
        )}
      </For>
      <Steps.CompletedContent>
        <p>Intervention enregistrée.</p>
      </Steps.CompletedContent>
      <div class="flex justify-between gap-3">
        <Steps.Prev as={Button} tone="neutral" variant="outline">
          Précédent
        </Steps.Prev>
        <Steps.Next as={Button}>Suivant</Steps.Next>
      </div>
    </Steps.Root>
  )
}

const meta = {
  title: "Components/Steps",
  component: Intervention,
  tags: ["autodocs"],
  args: { onStepChange: fn(), onStepComplete: fn() },
  parameters: { layout: "padded" },
} satisfies Meta<typeof Intervention>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The current step is announced as selected and its content shows, and Next moves on and ticks the step left behind.
 * Its props are in the Controls panel.
 */
export const Playground: Story = {
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    linear: { control: "boolean" },
  },
}

/** Down the side, for more steps than fit across a phone. The line to the next step turns green once it is done. */
export const Vertical: Story = {
  args: { orientation: "vertical", defaultStep: 1 },
  play: ({ canvasElement }) => {
    const canvas = within(canvasElement)
    expect(canvas.getByRole("tab", { name: "Parcelle" })).toHaveAttribute("data-complete")
    expect(canvas.getByRole("tab", { name: "Produit" })).toHaveAttribute("aria-selected", "true")
  },
}

/**
 * The current step is announced as selected, and its content shows. Next moves on and ticks the step left behind,
 * whose number gives way to the tick. A step already done is a button back to it. Past the last step the completed
 * content shows, and Next is disabled.
 */
export const TestMovingThroughTheSteps: Story = {
  name: "Test: Moving through the steps",
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const parcel = canvas.getByRole("tab", { name: "Parcelle" })
    expect(parcel).toHaveAttribute("aria-selected", "true")
    expect(canvas.getByRole("tabpanel")).toHaveTextContent("Sur quelle parcelle")
    expect(canvas.getByRole("button", { name: "Précédent" })).toBeDisabled()

    await userEvent.click(canvas.getByRole("button", { name: "Suivant" }))
    expect(canvas.getByRole("tab", { name: "Produit" })).toHaveAttribute("aria-selected", "true")
    expect(parcel).toHaveAttribute("data-complete")
    const mark = parcel.querySelector<HTMLElement>("[data-steps-indicator]")!
    await waitFor(() => expect(within(mark).getByText("1")).not.toBeVisible())
    expect(mark.querySelector("svg")).toBeVisible()
    expect(args.onStepChange).toHaveBeenLastCalledWith({ step: 1 })

    await userEvent.click(parcel)
    expect(parcel).toHaveAttribute("aria-selected", "true")

    const next = canvas.getByRole("button", { name: "Suivant" })
    for (let step = 0; step < steps.length; step++) await userEvent.click(next)
    expect(args.onStepChange).toHaveBeenLastCalledWith({ step: steps.length })
    expect(args.onStepComplete).toHaveBeenCalledTimes(1)
    await settled()
    expect(canvas.getByText("Intervention enregistrée.")).toBeVisible()
    expect(next).toBeDisabled()
  },
}

export const TestInvalidStep: Story = {
  name: "Test: Invalid step blocks Next",
  args: { linear: true, isStepValid: (index) => index !== 0, onStepInvalid: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Suivant" }))
    expect(canvas.getByRole("tab", { name: "Parcelle" })).toHaveAttribute("aria-selected", "true")
    expect(args.onStepInvalid).toHaveBeenCalledWith(expect.objectContaining({ step: 0, action: "next" }))
    expect(args.onStepChange).not.toHaveBeenCalled()
  },
}

/** Tab reaches the first step, and its ring shows whole from the first frame */
export const TestWithTheKeyboard: Story = {
  name: "Test: With the keyboard",
  play: async ({ canvasElement }) => {
    const step = within(canvasElement).getByRole("tab", { name: "Parcelle" })
    await userEvent.tab()
    expect(step).toHaveFocus()
    expect(getComputedStyle(step).outlineStyle).not.toBe("none")
    const easing = step.getAnimations() as CSSTransition[]
    expect(easing.map((transition) => transition.transitionProperty)).not.toContain("outline-color")
  },
}

/** The focus ring goes around the current step's own ring, on each side, and never across it */
export const TestFocusRingClearsTheCircle: Story = {
  name: "Test: Focus ring clears the circle",
  args: { orientation: "vertical" },
  play: ({ canvasElement }) => {
    const step = within(canvasElement).getByRole("tab", { name: "Parcelle" })
    const box = step.getBoundingClientRect()
    const circle = step.firstElementChild!.getBoundingClientRect()
    // 3px of focus ring, and the current step's ring, which ends 4px out from the circle
    expect(circle.left - box.left).toBeGreaterThanOrEqual(7)
    expect(circle.top - box.top).toBeGreaterThanOrEqual(7)
    expect(box.bottom - circle.bottom).toBeGreaterThanOrEqual(7)
  },
}

/** On a phone the three steps fit across the screen, their names under their circles, and nothing scrolls sideways */
export const TestOnAPhone: Story = {
  name: "Test: On a phone",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvasElement }) => {
    for (const tab of within(canvasElement).getAllByRole("tab")) {
      expect(tab.getBoundingClientRect().right).toBeLessThanOrEqual(innerWidth)
    }
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth)
  },
}

export const TestInDarkTheme: Story = {
  name: "Test: In dark theme",
  args: { defaultStep: 1 },
  globals: { theme: "dark" },
}

export const TestWithMoreContrast: Story = {
  name: "Test: With more contrast",
  args: { defaultStep: 1 },
  globals: { contrast: "more" },
}
