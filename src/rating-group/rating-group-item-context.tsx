import { RatingGroup as Ark } from "#ark/rating-group"
import type { Element } from "solid-js"

export type RatingGroupItemContextProps = Ark.ItemContextProps

/** Ark's own: renders its children with the state of the star around it */
export function RatingGroupItemContext(props: RatingGroupItemContextProps): Element {
  return <Ark.ItemContext {...props} />
}
