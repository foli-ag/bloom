import { useEditableContext } from "./use-editable.js"
import { Editable as Ark } from "#ark/editable"
import { omit, type Element } from "solid-js"
import { fieldBox } from "../internal/field.js"
import { tv } from "../internal/variants.js"

export type EditablePreviewProps = Omit<Ark.PreviewProps, "class" | "children"> & {
  class?: string | undefined
}

/**
 * The value as text, its words exactly where the field's will be, in the `Area`'s box. A press on it changes it. The
 * placeholder shows dimmed while it is empty.
 */
export function EditablePreview(props: EditablePreviewProps): Element {
  const field = useEditableContext()
  return (
    <Ark.Preview
      data-invalid={field.props().invalid ? "" : undefined}
      data-placeholder-shown={!field.value() ? "" : undefined}
      onFocus={() => {
        if ((field.props().activationMode ?? "focus") === "focus") field().edit()
      }}
      {...omit(props, "class")}
      class={fieldBox({ class: [preview(), props.class] })}
    >
      {field.value() || field.props().placeholder}
    </Ark.Preview>
  )
}

const preview = tv({
  base: [
    "col-start-1 row-start-1 flex min-w-0 cursor-text items-center border-border bg-transparent px-3 py-2 wrap-anywhere hover:border-strong",
    "data-placeholder-shown:text-muted data-disabled:cursor-not-allowed data-disabled:text-ink",
  ],
})
