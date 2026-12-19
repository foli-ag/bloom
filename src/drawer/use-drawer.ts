import { useDrawer as useArkDrawer, type UseDrawerProps as ArkProps, type UseDrawerReturn } from "#ark/drawer"
import { dismissal, type CloseOptions } from "../internal/dismissal.js"

export type UseDrawerProps = ArkProps & CloseOptions

export function useDrawer(props: UseDrawerProps | (() => UseDrawerProps) = {}): UseDrawerReturn {
  return useArkDrawer(() => {
    const own = typeof props === "function" ? props() : props
    return { ...own, dismissable: dismissal(own) }
  })
}
