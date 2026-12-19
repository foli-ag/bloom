import { useEditableContext } from "./use-editable.js"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { fieldLabel } from "../internal/field.js"

export type EditableLabelProps = Omit<JSX.LabelHTMLAttributes<HTMLLabelElement>, "class" | "children"> & {
  /** What the value is. It names the field, so it is required. */
  children: JSX.Element
  class?: string | undefined
}

export function EditableLabel(props: EditableLabelProps): Element {
  const field = useEditableContext()
  return (
    <label
      data-editable-label=""
      for={field().getInputProps().id}
      data-disabled={field.props().disabled ? "" : undefined}
      {...omit(props, "class")}
      class={fieldLabel({ class: props.class })}
    />
  )
}
