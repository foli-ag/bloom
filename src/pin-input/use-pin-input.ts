import { createContext, type Accessor } from "solid-js"
import {
  usePinInput as useArkPinInput,
  type UsePinInputProps as ArkProps,
  type UsePinInputReturn as ArkReturn,
} from "#ark/pin-input"

export interface PinInputTranslations {
  /**
   * The name of each box, such as ``(index, length) => `Chiffre ${index + 1} sur ${length}` ``. It is required, because
   * zag's is "pin code 1 of 6" in English, and a box has no words of its own.
   */
  inputLabel: (index: number, length: number) => string
}

export interface PinOptions {
  translations: PinInputTranslations
  sanitizeValue?: ArkProps["normalizeValue"]
  type?: ArkProps["validationType"]
  placeholder?: string | undefined
}
export type UsePinInputProps = Omit<ArkProps, "translations"> & PinOptions
export type UsePinInputReturn = ArkReturn & { placeholder?: Accessor<string | undefined> }
export const Placeholder = /* @__PURE__ */ createContext<Accessor<string | undefined>>(() => undefined)

/**
 * Ark's `usePinInput`, for a `PinInput.RootProvider`, with the names of the boxes required and empty boxes left blank
 * as `PinInput.Root` does
 */
export function usePinInput(props: UsePinInputProps | (() => UsePinInputProps)): UsePinInputReturn {
  const own = () => (typeof props === "function" ? props() : props)
  return Object.assign(
    useArkPinInput(() => {
      const current = own()
      return {
        ...current,
        validationType: current.validationType ?? current.type,
        normalizeValue: current.normalizeValue ?? current.sanitizeValue,
      }
    }),
    { placeholder: () => own().placeholder },
  )
}
