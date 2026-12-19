import type { JSX } from "@solidjs/web"
import { useEditableContext } from "./use-editable.js"
import { omit, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type EditableControlProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, "class"> & {
  class?: string | undefined
}

/**
 * The pencil at rest, or the save and cancel buttons while editing. Each has its own 48px target.
 */
export function EditableControl(props: EditableControlProps): Element {
  const field = useEditableContext()
  return (
    <div
      data-editable-control=""
      id={field.controlId}
      onKeyDown={(event) => {
        if (event.key === "Escape" && field().editing) field().cancel()
      }}
      {...omit(props, "class")}
      class={control({ class: props.class })}
    />
  )
}

// At the top of the box, so a name that wraps onto a second line leaves its buttons the height of one
const control = tv({
  base: "col-start-2 row-start-1 flex min-h-12 gap-2",
})
