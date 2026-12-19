import { useToggle as useArkToggle, type UseToggleProps as ArkProps, type UseToggleReturn } from "#ark/toggle"

export type UseToggleProps = Omit<ArkProps, "onPressedChange"> & {
  onPressedChange?: ((pressed: boolean) => void) | undefined
}

export function useToggle(props: UseToggleProps | (() => UseToggleProps) = {}): UseToggleReturn {
  return useArkToggle(() => {
    const own = typeof props === "function" ? props() : props
    return { ...own, onPressedChange: ({ pressed }) => own.onPressedChange?.(pressed) }
  })
}
