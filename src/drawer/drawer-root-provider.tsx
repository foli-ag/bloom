import { Drawer as Ark } from "#ark/drawer"
import type { Element } from "solid-js"

export type DrawerRootProviderProps = Omit<Ark.RootProviderProps, "lazyMount" | "unmountOnExit">

/** A root for a drawer made with `useDrawer`, whose state the app then reads and sets from outside it */
export function DrawerRootProvider(props: DrawerRootProviderProps): Element {
  return <Ark.RootProvider {...props} lazyMount unmountOnExit />
}
