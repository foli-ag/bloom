import { expect, userEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "storybook-solidjs-vite"
import { Link } from "./index.js"

const meta = {
  title: "Components/Link",
  component: Link,
  args: { href: "#journal", children: "Découvrir le journal" },
} satisfies Meta<typeof Link>
export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Découvrir le journal" })
    const label = within(link).getByText("Découvrir le journal")
    await userEvent.tab()
    await waitFor(() => expect(getComputedStyle(label).backgroundSize).toBe("100% 1px, 100% 1px"))
    expect(link).toHaveFocus()
    expect(link).not.toHaveAttribute("target")
  },
}

export const External: Story = {
  args: { href: "https://foli.ag", external: true, children: "Visiter foliag" },
  play: ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Visiter foliag" })
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener")
  },
}
