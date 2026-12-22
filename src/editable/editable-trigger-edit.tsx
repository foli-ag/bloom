import { Polymorphic, type PolymorphicProps, type ValidComponent } from "../internal/polymorphic.js"
import { useEditableContext } from "./use-editable.js"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { Mark } from "../internal/icons.jsx"
import { editableTrigger, editableTriggerMark } from "./editable-trigger-part.jsx"

export type EditableTriggerEditProps<As extends ValidComponent = "button"> = Omit<
  PolymorphicProps<As>,
  "class" | "children"
> & {
  /** What a press does, such as "Renommer". Shown after the pencil; wrap them in `sr-only` for a pencil alone. */
  children: JSX.Element
  class?: string | undefined
}

/**
 * Turns the value into a field, from a pencil in the box beside the words, there without a hover so a phone shows it too.
 * Its words follow the pencil. Focus comes back to it once the change is kept or put back.
 */
export function EditableTriggerEdit<As extends ValidComponent = "button">(
  props: EditableTriggerEditProps<As>,
): Element {
  const field = useEditableContext()
  const own = props as EditableTriggerEditProps
  return (
    <Polymorphic
      as={own.as ?? "button"}
      type="button"
      disabled={field.props().disabled || field.props().readOnly}
      id={field.triggerId}
      hidden={field().editing}
      onClick={() => field().edit()}
      {...omit(own, "class", "children", "as")}
      class={editableTrigger({ tone: "edit", class: own.class })}
    >
      <Mark class={editableTriggerMark}>
        <path d={pencil} />
        <path d="m13.5 6.5 4 4" />
      </Mark>
      {/* No box of its own, so words in `sr-only` leave no gap beside the pencil */}
      <span class="contents">{own.children}</span>
    </Polymorphic>
  )
}

const pencil = "M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4Z"
