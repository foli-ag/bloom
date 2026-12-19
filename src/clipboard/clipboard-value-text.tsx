import { Clipboard as Ark } from "#ark/clipboard"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type ClipboardValueTextProps = Omit<Ark.ValueTextProps, "class"> & {
  class?: string | undefined
}

/** The value as text, for a value too short to need a field, such as a code. A long one wraps anywhere. */
export function ClipboardValueText(props: ClipboardValueTextProps): Element {
  return <Ark.ValueText {...omit(props, "class")} class={valueText({ class: props.class })} />
}

const valueText = tv({ base: "text-base font-semibold tracking-body break-all text-ink" })
