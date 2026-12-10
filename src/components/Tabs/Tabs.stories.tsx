import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";
import { Icon } from "../Icon/Icon";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=229-2214";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    items: [
      { id: "overview", label: "Overview", content: "One panel per tab." },
      { id: "tokens", label: "Tokens", content: "References semantic tokens only." },
      { id: "policy", label: "Policy", content: "Guards G1–G16 check this." },
    ],
    variant: "line",
    size: "md",
    orientation: "horizontal",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "contained", "underline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
};

export const Underline: Story = {
  args: {
    variant: "underline",
    items: [
      { id: "dome", label: "Dome", content: "Dome content", icon: "home" as const },
      { id: "overview", label: "Overview", content: "Overview content" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
    const icon = canvas.getByTestId("ds-icon");
    await expect(icon).toBeInTheDocument();
  },
};

export const Focus: Story = {
  args: { variant: "underline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    await userEvent.tab();
    await expect(document.activeElement).toBe(tabs[0]);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["line", "contained", "underline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Tabs {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
};
