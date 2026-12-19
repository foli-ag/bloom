import { dynamic, type ComponentProps, type ValidComponent } from "@solidjs/web"
import { createComponent, isStatic, merge, omit, untrack, type Element } from "solid-js"

export type { ValidComponent } from "@solidjs/web"

export type PolymorphicProps<As extends ValidComponent, P = {}> = P & { as?: As | undefined } & Omit<
    ComponentProps<As>,
    keyof P | "as"
  >

export function Polymorphic<P extends object>(props: P & { as: ValidComponent }): Element {
  const Component = dynamic(() => props.as, { static: untrack(() => isStatic(props, "as")) })
  return createComponent(Component, omit(props, "as"))
}

// Map Bloom's typed `as` to Ark's render function. Keep machine-specific props such as a trigger's
// value, but take element props (including the ref) from the component the caller chooses.
type PartProps<P> = Omit<P, "asChild" | "render" | keyof ComponentProps<"button">> & Pick<P, Extract<keyof P, "value">>
export type ArkProps<As extends ValidComponent, P> = PolymorphicProps<As, PartProps<P>>

export function part<P extends object, Tag extends ValidComponent = "button">(Part: (props: P) => Element, tag?: Tag) {
  return function PartWithAs<As extends ValidComponent = Tag>(props: ArkProps<As, P>): Element {
    const rest = omit(props, "as")
    if (!tag && !untrack(() => props.as)) return createComponent(Part, rest as P)
    const Render = dynamic<ValidComponent>(() => props.as ?? tag ?? "button")
    return createComponent(
      Part,
      merge(rest, {
        render: (getProps: () => Record<string, unknown>) => createComponent(Render, getProps()),
      }) as P,
    )
  }
}
