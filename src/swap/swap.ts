import { useSwapContext, type UseSwapContext } from "#ark/swap"

export { SwapIndicator as Indicator, type SwapIndicatorProps as IndicatorProps } from "./swap-indicator.jsx"
export { SwapRoot as Root, type SwapRootProps as RootProps } from "./swap-root.jsx"
export {
  SwapRootProvider as RootProvider,
  type SwapRootProviderProps as RootProviderProps,
} from "./swap-root-provider.jsx"
import type { JSX } from "@solidjs/web"
export type ContextProps = { children: (api: UseSwapContext) => JSX.Element }

export function Context(props: ContextProps) {
  return props.children(useSwapContext())
}
