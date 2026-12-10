import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 200 } },
  },
  args: {
    label: undefined,
    icon: true,
    loading: false,
    disabled: false,
    placeholder: "Placeholder text",
  },
  argTypes: {
    icon: { control: "boolean" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const WithLabel: Story = {
  args: { label: "Label" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const NoIcon: Story = {
  args: { icon: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dropdown = canvas.getByTestId("ds-dropdown");
    await expect(dropdown).toBeInTheDocument();
    await expect(dropdown).toHaveAttribute("aria-disabled", "true");
  },
};

export const WithLabelAndIcon: Story = {
  args: { label: "Label", icon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

/** All Figma variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <Dropdown />
        <Dropdown icon={false} />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <Dropdown label="Label" />
        <Dropdown label="Label" icon={false} />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <Dropdown loading />
        <Dropdown loading label="Label" />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        <Dropdown disabled />
        <Dropdown disabled label="Label" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dropdowns = canvas.getAllByTestId("ds-dropdown");
    await expect(dropdowns.length).toBe(8);
  },
};
