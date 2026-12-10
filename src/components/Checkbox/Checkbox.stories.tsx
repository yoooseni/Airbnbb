import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Shared room",
    size: "medium",
    onChange: fn(),
  },
  argTypes: {
    size: { control: "radio", options: ["medium", "small"] },
    label: { control: "text" },
    description: { control: "text" },
    indeterminate: { control: "boolean" },
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    await expect(root).toBeInTheDocument();

    const input = root.querySelector("input[type='checkbox']") as HTMLInputElement;
    await expect(input).not.toBeChecked();

    await userEvent.click(input);
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(input).toBeChecked();
  },
};

export const WithDescription: Story = {
  args: {
    label: "Shared room",
    description: "A sleeping space and common areas that may be shared with others",
  },
};

export const Checked: Story = {
  args: {
    label: "Shared room",
    defaultChecked: true,
  },
};

export const CheckedWithDescription: Story = {
  args: {
    label: "Shared room",
    description: "A sleeping space and common areas that may be shared with others",
    defaultChecked: true,
  },
};

export const Small: Story = {
  args: {
    size: "small",
    label: "Shared room",
  },
};

export const SmallChecked: Story = {
  args: {
    size: "small",
    label: "Shared room",
    defaultChecked: true,
  },
};

export const Indeterminate: Story = {
  args: {
    label: "Indeterminate",
    indeterminate: true,
  },
};

export const Invalid: Story = {
  args: {
    label: "Invalid option",
    invalid: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    await expect(root).toBeInTheDocument();

    const input = root.querySelector("input[type='checkbox']") as HTMLInputElement;
    await expect(input).toBeDisabled();

    await userEvent.click(input);
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Disabled checked",
    disabled: true,
    defaultChecked: true,
  },
};

export const FocusUnchecked: Story = {
  args: {
    label: "Focus unchecked",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = root.querySelector("input[type='checkbox']") as HTMLInputElement;
    await userEvent.tab();
    await expect(input).toHaveFocus();
  },
};

export const FocusChecked: Story = {
  args: {
    label: "Focus checked",
    defaultChecked: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = root.querySelector("input[type='checkbox']") as HTMLInputElement;
    await userEvent.tab();
    await expect(input).toHaveFocus();
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <h3 style={{ margin: 0, fontSize: 14, color: "#5E5E5E" }}>Medium</h3>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Unchecked</p>
          <Checkbox label="Shared room" />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Checked</p>
          <Checkbox label="Shared room" defaultChecked />
        </div>
      </div>

      <h3 style={{ margin: 0, fontSize: 14, color: "#5E5E5E" }}>Medium with description</h3>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Unchecked</p>
          <Checkbox
            label="Shared room"
            description="A sleeping space and common areas that may be shared with others"
          />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Checked</p>
          <Checkbox
            label="Shared room"
            description="A sleeping space and common areas that may be shared with others"
            defaultChecked
          />
        </div>
      </div>

      <h3 style={{ margin: 0, fontSize: 14, color: "#5E5E5E" }}>Small</h3>
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Unchecked</p>
          <Checkbox size="small" label="Shared room" />
        </div>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#717171" }}>Checked</p>
          <Checkbox size="small" label="Shared room" defaultChecked />
        </div>
      </div>

      <h3 style={{ margin: 0, fontSize: 14, color: "#5E5E5E" }}>Disabled</h3>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        <Checkbox label="Disabled unchecked" disabled />
        <Checkbox label="Disabled checked" disabled defaultChecked />
      </div>

      <h3 style={{ margin: 0, fontSize: 14, color: "#5E5E5E" }}>Invalid</h3>
      <Checkbox label="Invalid option" invalid />
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};
