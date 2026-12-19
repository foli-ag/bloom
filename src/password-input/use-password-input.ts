import {
  usePasswordInput as useArkPasswordInput,
  type UsePasswordInputProps,
  type UsePasswordInputReturn,
} from "#ark/password-input"

/**
 * Zag names the button "Show password" and "Hide password" in English. Empty, its name comes from the `Indicator`'s
 * words.
 */
export const translations = { visibilityTrigger: () => "" }

/** Ark's `usePasswordInput`, for a `PasswordInput.RootProvider`, with zag's English label emptied as `Root` does */
export function usePasswordInput(
  props: UsePasswordInputProps | (() => UsePasswordInputProps) = {},
): UsePasswordInputReturn {
  return useArkPasswordInput(() => ({ ...(typeof props === "function" ? props() : props), translations }))
}
