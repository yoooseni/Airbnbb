import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Toggle } from "./Toggle";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-4190";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { label: "AI descriptions", size: "md", onClick: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    checked: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  args: { label: "Off" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-toggle")).toBeInTheDocument();
  },
};

export const On: Story = {
  args: { label: "On", defaultChecked: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByTestId("ds-toggle");
    await expect(toggle).toBeInTheDocument();
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await userEvent.click(toggle);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Focus: Story = {
  args: { label: "Focus me" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByTestId("ds-toggle");
    await userEvent.tab();
    await expect(document.activeElement).toBe(toggle);
    const track = toggle.querySelector(".ds-toggle__track");
    await expect(track).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { label: "Disabled", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByTestId("ds-toggle") as HTMLButtonElement;
    await expect(toggle.disabled).toBe(true);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        <Toggle label="Off" />
        <Toggle label="On" defaultChecked />
        <Toggle label="Disabled" disabled />
      </div>
    </div>
  ),
};
