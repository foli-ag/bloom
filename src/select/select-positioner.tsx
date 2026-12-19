import { Select as Ark, useSelectContext } from "#ark/select"
import { Portal, type JSX } from "@solidjs/web"
import { omit, Show, type Element } from "solid-js"
import { sheetPanel, sheetPositioner } from "../internal/overlay.js"

export type SelectPositionerProps = Omit<Ark.PositionerProps, "class" | "children"> & {
  /** The `Content`, and a `Trigger.Close` after it */
  children: JSX.Element
  /** Repeat the field name above a phone sheet that covers the original label. */
  sheetTitle?: string | undefined
  class?: string | undefined
}

/**
 * Places the list under the field from 640px, in a panel at least as wide as the field. On a phone it is the dim over
 * the whole screen, holding the panel at the bottom as a sheet, and a tap on the dim closes it. It is drawn at the end
 * of `<body>`, so nothing the select sits in can clip it.
 */
export function SelectPositioner(props: SelectPositionerProps): Element {
  const api = useSelectContext()
  const state = () => (api().open ? "open" : "closed")
  return (
    <Portal>
      <Ark.Positioner
        {...omit(props, "class", "children", "sheetTitle")}
        class={sheetPositioner({ holds: "list", class: props.class })}
        data-state={state()}
      >
        <div class={sheetPanel({ scroll: "list" })} data-state={state()}>
          <Show when={props.sheetTitle}>
            <p aria-hidden="true" class="shrink-0 border-b border-border px-5 py-3 text-lg font-bold sm:hidden">
              {props.sheetTitle}
            </p>
          </Show>
          {props.children}
        </div>
      </Ark.Positioner>
    </Portal>
  )
}
