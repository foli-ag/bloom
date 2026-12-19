/**
 * Drags `element` down by `dy` pixels, or up when it is negative, with a touch pointer, the way a thumb does. Zag
 * follows the pointer from its first move, so the events are dispatched one by one.
 */
export async function swipe(element: HTMLElement, dy: number): Promise<void> {
  const { left, top } = element.getBoundingClientRect()
  const init = { bubbles: true, pointerId: 1, pointerType: "touch", isPrimary: true, clientX: left + 20, button: 0 }
  element.dispatchEvent(new PointerEvent("pointerdown", { ...init, clientY: top + 20, buttons: 1 }))
  // Touch drags also deliver touch events, which the drawer tracks to arbitrate native scrolling.
  function touch(type: "touchstart" | "touchmove" | "touchend", clientY: number) {
    const point = new Touch({ identifier: 1, target: element, clientX: init.clientX, clientY })
    element.dispatchEvent(
      new TouchEvent(type, {
        bubbles: true,
        cancelable: true,
        touches: type === "touchend" ? [] : [point],
        changedTouches: [point],
      }),
    )
  }
  touch("touchstart", top + 20)
  for (let step = 1; step <= 10; step++) {
    element.dispatchEvent(
      new PointerEvent("pointermove", { ...init, clientY: top + 20 + (dy * step) / 10, buttons: 1 }),
    )
    touch("touchmove", top + 20 + (dy * step) / 10)
    await frame()
  }
  element.dispatchEvent(new PointerEvent("pointerup", { ...init, clientY: top + 20 + dy }))
  touch("touchend", top + 20 + dy)
  // The machine applies the release and starts the snap transition on the next frame.
  await frame()
}

export function frame(): Promise<number> {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}
