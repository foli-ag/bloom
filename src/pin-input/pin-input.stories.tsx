import { createSignal, For, Show } from "solid-js"
import { expect, fn, userEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "storybook-solidjs-vite"
import { Button } from "../button/index.js"
import { PinInput } from "./index.js"

const translations: PinInput.RootProps["translations"] = {
  inputLabel: (index, length) => `Chiffre ${index + 1} sur ${length}`,
}

function SmsCode(props: Partial<PinInput.RootProps>) {
  return (
    <form>
      <PinInput.Root count={6} name="code" otp translations={translations} {...props}>
        <PinInput.Label>Code reçu par SMS</PinInput.Label>
        <PinInput.Control>
          <For each={[0, 1, 2, 3, 4, 5]}>{(index) => <PinInput.Input index={index} />}</For>
        </PinInput.Control>
        <PinInput.HiddenInput />
        {props.invalid && (
          <p role="alert" class="text-sm text-danger-text">
            Code incorrect. Vérifiez les six chiffres du dernier SMS.
          </p>
        )}
      </PinInput.Root>
    </form>
  )
}

const meta = {
  title: "Components/PinInput",
  component: SmsCode,
  tags: ["autodocs"],
  args: { onValueComplete: fn() },
} satisfies Meta<typeof SmsCode>

export default meta
type Story = StoryObj<typeof meta>

function paste(text: string) {
  const clipboardData = new DataTransfer()
  clipboardData.setData("text/plain", text)
  document.activeElement!.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }))
}

/**
 * Focus moves on as each digit of the code is typed and back on Backspace, and the whole code goes into the form once
 * it is complete. Its props are in the Controls panel.
 */
export const Playground: Story = {
  args: { name: "code", otp: true },
  argTypes: {
    name: { control: "text" },
    placeholder: { control: "text" },
    type: { control: "inline-radio", options: ["numeric", "alphanumeric", "alphabetic"] },
    otp: { control: "boolean" },
    mask: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    invalid: { control: "boolean" },
    required: { control: "boolean" },
  },
}

export const Filled: Story = {
  render: () => <SmsCode defaultValue={["4", "8", "2", "9", "1", "5"]} />,
}

export const Invalid: Story = {
  render: () => <SmsCode defaultValue={["4", "8", "2", "9", "1", "5"]} invalid />,
}

/** Expiry calls for a new code, not another attempt with the same one. */
export const Expired: Story = {
  render: () => {
    const [sent, setSent] = createSignal(false)
    return (
      <div class="grid w-[min(20rem,100vw-2rem)] gap-3">
        <Show
          when={sent()}
          fallback={
            <>
              <p role="alert" class="text-danger-text">
                Code expiré. Demandez un nouveau SMS.
              </p>
              <Button onClick={() => setSent(true)}>Renvoyer le code</Button>
            </>
          }
        >
          <p role="status">Nouveau SMS envoyé.</p>
          <SmsCode autoFocus />
        </Show>
      </div>
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true },
}

/**
 * Each box is named in French, not by zag's "pin code 1 of 6". Focus moves on as each digit is typed and back on
 * Backspace, and the whole code goes into the form once it is complete.
 */
export const TestTypingACode: Story = {
  name: "Test: Typing a code",
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const first = canvas.getByRole("textbox", { name: "Chiffre 1 sur 6" })
    expect(first).toHaveAttribute("autocomplete", "one-time-code")
    expect(first).toHaveAttribute("inputmode", "numeric")

    await userEvent.click(first)
    await userEvent.keyboard("482")
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Chiffre 4 sur 6" })).toHaveFocus())
    await userEvent.keyboard("{Backspace}")
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Chiffre 3 sur 6" })).toHaveFocus())
    expect(canvas.getByRole("textbox", { name: "Chiffre 3 sur 6" })).toHaveValue("")

    await userEvent.keyboard("2915")
    await waitFor(() =>
      expect(args.onValueComplete).toHaveBeenCalledWith(expect.objectContaining({ valueAsString: "482915" })),
    )
    expect(new FormData(canvasElement.querySelector("form")!).get("code")).toBe("482915")
  },
}

/** Pasting the code from a message fills every box at once */
export const TestPastingTheCode: Story = {
  name: "Test: Pasting the code",
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    // A 320px phone leaves 288px for all six boxes after the page gutters.
    const form = canvasElement.querySelector("form")!
    form.style.width = "288px"
    expect(form.scrollWidth).toBeLessThanOrEqual(form.clientWidth)
    await userEvent.click(canvas.getByRole("textbox", { name: "Chiffre 1 sur 6" }))
    paste("731046")
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Chiffre 6 sur 6" })).toHaveValue("6"))
    expect(args.onValueComplete).toHaveBeenCalledWith(expect.objectContaining({ valueAsString: "731046" }))
  },
}

export const TestInDarkTheme: Story = {
  name: "Test: In dark theme",
  render: () => <SmsCode defaultValue={["4", "8", "2", "", "", ""]} />,
  globals: { theme: "dark" },
}

export const TestWithMoreContrast: Story = {
  name: "Test: With more contrast",
  render: () => <SmsCode defaultValue={["4", "8", "2", "", "", ""]} />,
  globals: { contrast: "more" },
}
