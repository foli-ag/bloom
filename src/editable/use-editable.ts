import {
  useEditable as useArkEditable,
  type UseEditableProps as ArkProps,
  type UseEditableReturn as ArkReturn,
} from "#ark/editable"
import { createContext, createMemo, createSignal, createUniqueId, untrack, useContext } from "solid-js"

export type ValueChangeDetails = { value: string }
export type EditChangeDetails = { edit: boolean }
export type ActivationMode = "focus" | "click" | "dblclick" | "none"
export type SubmitMode = "enter" | "blur" | "both" | "none"

export interface UseEditableProps extends Pick<ArkProps, "id" | "ids" | "disabled" | "finalFocusEl"> {
  name?: string
  form?: string
  placeholder?: string
  "aria-label"?: string
  value?: string
  defaultValue?: string
  edit?: boolean
  defaultEdit?: boolean
  readOnly?: boolean
  invalid?: boolean
  required?: boolean
  maxLength?: number
  activationMode?: ActivationMode
  submitMode?: SubmitMode
  onEditChange?: (details: EditChangeDetails) => void
  onValueChange?: (details: ValueChangeDetails) => void
  onValueCommit?: (details: ValueChangeDetails) => void
  onValueRevert?: (details: ValueChangeDetails) => void
}

// Ark edits a keyed record. A Bloom field edits one record, with its draft kept separate
// from the committed value so that cancelling never changes the submitted form.
export function useEditable(input: UseEditableProps | (() => UseEditableProps) = {}): UseEditableReturn {
  const props = () => (typeof input === "function" ? input() : input)
  const id = createUniqueId()
  const [saved, setSaved] = createSignal(untrack(() => props().defaultValue ?? ""))
  const value = () => props().value ?? saved()
  const triggerId = id + ":edit"
  const api = useArkEditable(() => {
    const p = props()
    return {
      id: p.id ?? id,
      ids: p.ids,
      disabled: p.disabled,
      canEdit: () => !p.readOnly,
      activationMode: p.activationMode === "none" ? "manual" : p.activationMode === "dblclick" ? "dblclick" : "click",
      getValueText: value,
      editingValue: p.edit === undefined ? undefined : p.edit ? "" : null,
      defaultEditingValue: p.defaultEdit ? "" : null,
      onEditingValueChange: ({ editingValue }) => p.onEditChange?.({ edit: editingValue !== null }),
      finalFocusEl: p.finalFocusEl ?? (() => document.getElementById(triggerId)),
      onInteractOutside(details) {
        if (details.target instanceof Element && details.target.closest("[data-editable-control]")?.id === id) {
          details.preventDefault()
        } else if (p.submitMode === "none" || p.submitMode === "enter") details.preventDefault()
      },
      onCommit({ text }) {
        setSaved(text)
        props().onValueCommit?.({ value: text })
      },
      onCancel() {
        props().onValueRevert?.({ value: value() })
      },
    }
  })
  return Object.assign(
    createMemo(() => ({
      ...api(),
      value: api().editing ? api().inputValue : value(),
      submit: api().commit,
      setValue(text: string) {
        if (api().editing) api().setInputValue(text)
        else setSaved(text)
        props().onValueChange?.({ value: text })
      },
    })),
    { props, value, triggerId, controlId: id },
  )
}

export interface UseEditableReturn {
  (): ReturnType<ArkReturn> & { value: string; submit: () => void; setValue: (text: string) => void }
  props: () => UseEditableProps
  value: () => string
  triggerId: string
  controlId: string
}
export const FieldContext = /* @__PURE__ */ createContext<UseEditableReturn>()
export function useEditableContext(): UseEditableReturn {
  const field = useContext(FieldContext)
  if (!field) throw new Error("Editable parts need an Editable.Root or Editable.RootProvider")
  return field
}
