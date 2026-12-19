import { Polymorphic, type PolymorphicProps, type ValidComponent } from "../internal/polymorphic.js"
import { useEditableContext } from "./use-editable.js"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { Mark } from "../internal/icons.jsx"
import { editableTrigger, editableTriggerMark } from "./editable-trigger-part.jsx"

export type EditableTriggerCancelProps<As extends ValidComponent = "button"> = Omit<
  PolymorphicProps<As>,
  "class" | "children"
> & {
  /** What a press does, such as "Annuler". They name the cross for a screen reader. */
  children: JSX.Element
  class?: string | undefined
}

/**
 * Puts the value back as it was, from a cross at the very end of the field. Escape does the same, and on a phone, whose
 * keyboard has no Escape, this is the way back.
 */
export function EditableTriggerCancel<As extends ValidComponent = "button">(
  props: EditableTriggerCancelProps<As>,
): Element {
  const field = useEditableContext()
  const own = props as EditableTriggerCancelProps
  return (
    <Polymorphic
      as={own.as ?? "button"}
      type="button"
      disabled={field.props().disabled || field.props().readOnly}
      hidden={!field().editing}
      onClick={() => field().cancel()}
      {...omit(own, "class", "children", "as")}
      class={editableTrigger({ tone: "cancel", class: own.class })}
    >
      <Mark class={editableTriggerMark}>
        <path d="M6 6l12 12M18 6 6 18" />
      </Mark>
      <span class="sr-only">{own.children}</span>
    </Polymorphic>
  )
}
