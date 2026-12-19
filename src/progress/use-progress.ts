import { createMemo, createSignal, untrack, type Element } from "solid-js"
import {
  useProgressContext as useArkContext,
  type Progress,
  useProgress as useArkProgress,
  type UseProgressProps as ArkProps,
  type UseProgressReturn as ArkReturn,
} from "#ark/progress"

export interface ProgressTranslations {
  /**
   * The value as a screen reader says it, ``({ percent }) => `${percent} %` ``, and what it says while `value` is null,
   * such as "Chargement". There is no default: zag's says "loading..." in English and writes the percent the American
   * way. A bar with no `Label` takes it as its name.
   */
  value: (details: Progress.ValueTranslationDetails) => string
}

export interface ProgressOptions {
  defaultValue?: number | null | undefined
  onValueChange?: ((details: { value: number | null }) => void) | undefined
}
export type UseProgressProps = Omit<ArkProps, "translations"> & ProgressOptions & { translations: ProgressTranslations }
export type UseProgressReturn = () => ReturnType<ArkReturn> & {
  setValue: (value: number | null) => void
  setToMin: () => void
  setToMax: () => void
}

/** Ark's `useProgress`, for a `Progress.RootProvider`, with the words a screen reader says required */
export function useProgress(props: UseProgressProps | (() => UseProgressProps)): UseProgressReturn {
  // Ark's bar is read-only. Keep Bloom's imperative API for provider users.
  const current = () => (typeof props === "function" ? props() : props)
  const [local, setLocal] = createSignal(
    untrack(() => {
      const initial = current()
      return initial.defaultValue === undefined ? ((initial.min ?? 0) + (initial.max ?? 100)) / 2 : initial.defaultValue
    }),
  )
  const api = useArkProgress(() => {
    const own = current()
    return { ...own, value: own.value === undefined ? local() : own.value }
  })
  const setValue = (next: number | null) => {
    const { value, min, max } = api()
    const bounded = next === null ? null : Math.max(min, Math.min(next, max))
    if (value === bounded) return
    if (current().value === undefined) setLocal(bounded)
    current().onValueChange?.({ value: bounded })
  }
  return createMemo(() => ({
    ...api(),
    setValue,
    setToMin: () => setValue(api().min),
    setToMax: () => setValue(api().max),
  }))
}

export function useProgressContext(): UseProgressReturn {
  return useArkContext() as UseProgressReturn
}
export interface ContextProps {
  children: (api: UseProgressReturn) => Element
}
export function Context(props: ContextProps): Element {
  return props.children(useProgressContext())
}
