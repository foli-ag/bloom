import type { JSX } from "@solidjs/web"
import { useEditableContext } from "./use-editable.js"
import { createSignal, omit, onSettled, type Element } from "solid-js"
import { tv } from "../internal/variants.js"

export type EditableAreaProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, "class"> & {
  class?: string | undefined
}

/**
 * The preview and input share the first column. The actions sit beside them, outside the field's
 * border, so the focus ring always encloses exactly the part that has focus.
 *
 * Once its first frame is on the screen, it marks itself settled: buttons that appear from then on pop in, and a field
 * open from the start is simply there.
 */
export function EditableArea(props: EditableAreaProps): Element {
  const field = useEditableContext()
  const [settled, setSettled] = createSignal(false)
  // Zag starts once the page has settled too, and only then shows a field that is open from the start. Two frames on,
  // that field has been drawn without easing.
  onSettled(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSettled(true))
    })
    return () => cancelAnimationFrame(frame)
  })
  return (
    <div
      data-editable-area=""
      data-invalid={field.props().invalid ? "" : undefined}
      data-disabled={field.props().disabled ? "" : undefined}
      data-focus={field().editing ? "" : undefined}
      {...omit(props, "class")}
      data-settled={settled() ? "" : undefined}
      class={area({ class: props.class })}
    />
  )
}

const area = tv({
  base: "@container group/area grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2",
})
