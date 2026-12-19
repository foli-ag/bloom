import { useEditableContext } from "./use-editable.js"
import { Editable as Ark } from "#ark/editable"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"
import { fieldBox } from "../internal/field.js"

export type EditableInputProps = Omit<Ark.InputProps, "class"> & {
  class?: string | undefined
}

/**
 * The field owns its border and keyboard focus ring. Its text aligns with the preview.
 */
export function EditableInput(props: EditableInputProps): Element {
  const field = useEditableContext()
  const options = field.props
  return (
    <Ark.Input
      placeholder={options().placeholder}
      aria-label={options()["aria-label"]}
      aria-invalid={options().invalid ? "true" : undefined}
      required={options().required && field().editing}
      maxlength={options().maxLength}
      onInput={(e) => options().onValueChange?.({ value: e.currentTarget.value })}
      onKeyDown={(e) => {
        if (e.key === "Enter" && (options().submitMode === "blur" || options().submitMode === "none"))
          e.preventDefault()
      }}
      {...omit(props, "class")}
      class={fieldBox({ class: [input(), props.class] })}
    />
  )
}

const input = tv({
  base: "col-start-1 row-start-1 min-w-0 px-3 py-2 selection:bg-primary-300 selection:text-primary-950",
})
