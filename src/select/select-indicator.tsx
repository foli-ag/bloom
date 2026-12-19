import { Select as Ark } from "#ark/select"
import { omit, type Element } from "solid-js"
import { indicatorChevron } from "../internal/disclosure.js"
import { Chevron } from "../internal/icons.jsx"

export type SelectIndicatorProps = Omit<Ark.IndicatorProps, "class" | "children" | "as"> & {
  class?: string | undefined
}

/** A chevron at the end of the field that turns as the list opens. It keeps to the end when chips leave the words of the field to a screen reader. */
export function SelectIndicator(props: SelectIndicatorProps): Element {
  return (
    <Ark.Indicator {...omit(props, "class")} class={indicatorChevron({ class: ["ms-auto", props.class] })}>
      <Chevron class="size-5" />
    </Ark.Indicator>
  )
}
