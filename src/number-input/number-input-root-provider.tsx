import type { UseNumberInputReturn } from "./use-number-input.js"
import { NumberInput as Ark } from "#ark/number-input"
import { omit, type Element } from "solid-js"
import { fieldRoot } from "../internal/field.js"

export type NumberInputRootProviderProps = Omit<Ark.RootProviderProps, "class" | "value"> & {
  value: UseNumberInputReturn
  class?: string | undefined
}

/** A root for a number input made with `useNumberInput`, whose state the app then reads and sets from outside it. It looks like `Root`. */
export function NumberInputRootProvider(props: NumberInputRootProviderProps): Element {
  return (
    <Ark.RootProvider
      {...omit(props, "class", "value")}
      value={props.value.ark}
      class={fieldRoot({ class: props.class })}
    />
  )
}
