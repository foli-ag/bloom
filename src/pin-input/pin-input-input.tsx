import { PinInput as Ark } from "#ark/pin-input"
import { Placeholder } from "./use-pin-input.js"
import { useContext, omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"
import { fieldBox } from "../internal/field.js"

export type PinInputInputProps = Omit<Ark.InputProps, "class"> & {
  class?: string | undefined
}

/**
 * One box, up to 48px wide and 56px tall, its character large and centered. A box that holds a character takes the firm edge
 * of a field in use, easing to it as the character lands, so the farmer sees how much of the code is in. A pasted code
 * firms every box at once.
 */
export function PinInputInput(props: PinInputInputProps): Element {
  const placeholder = useContext(Placeholder)
  return (
    <Ark.Input
      placeholder={placeholder()}
      {...omit(props, "class")}
      class={fieldBox({ size: "lg", class: [input(), props.class] })}
    />
  )
}

const input = tv({
  base: [
    "h-14 w-12 min-w-0 p-0 text-center text-xl font-semibold tabular-nums placeholder:text-muted",
    "disabled:placeholder:text-disabled-ink",
    "data-filled:not-data-invalid:enabled:border-ink",
  ],
})
