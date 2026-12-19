import { Placeholder, type UsePinInputReturn } from "./use-pin-input.js"
import { PinInput as Ark } from "#ark/pin-input"
import { omit, type Element } from "solid-js"
import { fieldRoot } from "../internal/field.js"

export type PinInputRootProviderProps = Omit<Ark.RootProviderProps, "class" | "value"> & {
  value: UsePinInputReturn
  class?: string | undefined
}

/** A root for a code input made with `usePinInput`, whose state the app then reads and sets from outside it. It looks like `Root`. */
export function PinInputRootProvider(props: PinInputRootProviderProps): Element {
  return (
    <Placeholder value={() => props.value.placeholder?.()}>
      <Ark.RootProvider {...omit(props, "class")} class={fieldRoot({ class: props.class })} />
    </Placeholder>
  )
}
