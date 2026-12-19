import { Clipboard as Ark } from "#ark/clipboard"
import { omit, type Element } from "solid-js"
import { fieldRoot } from "../internal/field.js"

export type ClipboardRootProviderProps = Omit<Ark.RootProviderProps, "class"> & {
  class?: string | undefined
}

/** A root for a machine made with bloom's `useClipboard`, whose state the app then reads and sets from outside it */
export function ClipboardRootProvider(props: ClipboardRootProviderProps): Element {
  return <Ark.RootProvider {...omit(props, "class")} class={fieldRoot({ class: props.class })} />
}
