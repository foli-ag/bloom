import { Editable as Ark } from "#ark/editable"
import type { JSX } from "@solidjs/web"
import { omit, type Element } from "solid-js"
import { fieldRoot } from "../internal/field.js"
import { FieldContext, type UseEditableReturn } from "./use-editable.js"

export type EditableRootProviderProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, "class" | "value"> & {
  value: UseEditableReturn
  class?: string | undefined
}

export function EditableRootProvider(props: EditableRootProviderProps): Element {
  const field = () => props.value
  const options = () => field().props()
  return (
    <FieldContext value={props.value}>
      <Ark.RootProvider value={props.value}>
        <div
          {...omit(props, "class", "children", "value")}
          data-editable-root=""
          class={fieldRoot({ class: props.class })}
        >
          {props.children}
          <input
            type="hidden"
            name={options().name}
            form={options().form}
            disabled={options().disabled}
            value={field().value()}
          />
        </div>
      </Ark.RootProvider>
    </FieldContext>
  )
}
