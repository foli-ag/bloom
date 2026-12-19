import { PinInput as Ark } from "#ark/pin-input"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type PinInputControlProps = Omit<Ark.ControlProps, "class"> & {
  class?: string | undefined
}

/** The row of boxes, close enough to read as one code and far enough apart for a thumb */
export function PinInputControl(props: PinInputControlProps): Element {
  return <Ark.Control {...omit(props, "class")} class={control({ class: props.class })} />
}

const control = tv({ base: "flex min-w-0 gap-2 max-[360px]:gap-1" })
