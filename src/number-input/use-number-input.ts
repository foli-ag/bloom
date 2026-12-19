import {
  useNumberInput as useArkNumberInput,
  useNumberInputContext as useArkContext,
  type UseNumberInputProps as ArkProps,
  type UseNumberInputReturn as ArkReturn,
} from "#ark/number-input"
import { createNumberParser } from "@zag-js/utils/i18n"
import { createMemo, type Element } from "solid-js"

export interface ValueChangeDetails {
  value: string
  valueAsNumber: number
}
export interface FocusChangeDetails extends ValueChangeDetails {
  focused: boolean
}
export interface ValueInvalidDetails extends ValueChangeDetails {
  reason: "rangeUnderflow" | "rangeOverflow"
}
export interface NumberProps {
  locale: string
  allowOverflow?: boolean | undefined
  clampValueOnBlur?: boolean | undefined
  value?: string | number | null | undefined
  defaultValue?: string | number | null | undefined
  onValueChange?: ((details: ValueChangeDetails) => void) | undefined
  onValueCommit?: ((details: ValueChangeDetails) => void) | undefined
  onFocusChange?: ((details: FocusChangeDetails) => void) | undefined
  onValueInvalid?: ((details: ValueInvalidDetails) => void) | undefined
}

export type UseNumberInputProps = Omit<ArkProps, "translations" | keyof NumberProps> & NumberProps

// Preserve the app's locale and Bloom's string/number pair. Ark uses a nullable
// number internally and keeps the text being typed separately.
function details(input: { value: number | null; formattedValue: string }): ValueChangeDetails {
  return { value: input.formattedValue, valueAsNumber: input.value ?? Number.NaN }
}

export function numberProps(props: NumberProps & Pick<ArkProps, "formatOptions" | "allowOutOfRange">) {
  const formatOptions = props.formatOptions ?? { maximumFractionDigits: 20, useGrouping: false }
  const parse = (value: NumberProps["value"]) => {
    if (typeof value !== "string") return value
    if (!value.trim()) return null
    const number = createNumberParser(props.locale, formatOptions).parse(value)
    return Number.isFinite(number) ? number : null
  }
  return {
    allowOutOfRange:
      props.allowOutOfRange ?? (props.clampValueOnBlur === undefined ? props.allowOverflow : !props.clampValueOnBlur),
    value: parse(props.value),
    defaultValue: parse(props.defaultValue),
    formatOptions,
    translations: { incrementLabel: "", decrementLabel: "", roleDescription: "" },
    onValueChange: (d) => props.onValueChange?.(details(d)),
    onValueCommit: (d) => props.onValueCommit?.(details(d)),
    onFocusChange: (d) => props.onFocusChange?.({ ...details(d), focused: d.focused }),
    onValueInvalid: (d) =>
      props.onValueInvalid?.({
        ...details(d),
        reason: d.reason === "range-overflow" ? "rangeOverflow" : "rangeUnderflow",
      }),
  } satisfies Partial<ArkProps>
}

function bloomApi(ark: ArkReturn): UseNumberInputReturn {
  return Object.assign(
    createMemo(() => ({ ...ark(), ...details(ark()) })),
    { ark },
  )
}

export interface UseNumberInputReturn {
  (): Omit<ReturnType<ArkReturn>, "value"> & ValueChangeDetails
  ark: ArkReturn
}

export function useNumberInput(props: UseNumberInputProps | (() => UseNumberInputProps)): UseNumberInputReturn {
  return bloomApi(
    useArkNumberInput(() => {
      const own = typeof props === "function" ? props() : props
      return { ...own, ...numberProps(own) }
    }),
  )
}

export function useNumberInputContext(): UseNumberInputReturn {
  return bloomApi(useArkContext())
}
export interface ContextProps {
  children: (api: UseNumberInputReturn) => Element
}
export function Context(props: ContextProps) {
  return props.children(useNumberInputContext())
}
