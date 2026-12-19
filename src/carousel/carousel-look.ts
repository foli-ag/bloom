import { createContext, useContext, type Accessor } from "solid-js"

/** Whether the root asks its row to show the slides next to the current one at its edges */
export const CarouselPeek = /* @__PURE__ */ createContext<{
  peek: Accessor<boolean>
  padding: Accessor<string | undefined>
}>({ peek: () => false, padding: () => undefined })

export const useCarouselPeek = () => useContext(CarouselPeek)
