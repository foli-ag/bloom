import type { UseToggleReturn } from "#ark/toggle"
import { ToggleProvider } from "#ark-toggle-context"
import { mergeProps } from "@zag-js/solid"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { toggleContent, toggleRoot } from "./toggle-root.jsx"

export type ToggleRootProviderProps = Omit<
  JSX.ButtonHTMLAttributes<HTMLButtonElement>,
  "class" | "children" | "value"
> & {
  value: UseToggleReturn
  /** Its words, as for `Toggle.Root` */
  children: JSX.Element
  class?: string | undefined
}

/** A toggle made with `useToggle`, whose state the app then reads and sets from outside it */
export function ToggleRootProvider(props: ToggleRootProviderProps): Element {
  const merged = mergeProps(() => props.value().getRootProps(), omit(props, "value", "class", "children"))
  return (
    <ToggleProvider value={props.value}>
      <button {...merged} class={toggleRoot({ class: props.class })}>
        <span class={toggleContent()}>{props.children}</span>
      </button>
    </ToggleProvider>
  )
}
