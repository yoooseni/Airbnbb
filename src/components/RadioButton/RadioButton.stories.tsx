import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=213-1944";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { label: "Option", items: undefined },
  argTypes: {
    label: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: { label: "Unchecked" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Checked: Story = {
  args: { label: "Checked", defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("radio") as HTMLInputElement;
    await expect(input.checked).toBe(true);
  },
};

export const WithItems: Story = {
  args: {
    label: "Choose one",
    items: [
      { value: "a", label: "Option A" },
      { value: "b", label: "Option B" },
      { value: "c", label: "Option C" },
    ],
    defaultSelected: "a",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
    const radios = canvas.getAllByRole("radio");
    await expect(radios).toHaveLength(3);
    await expect((radios[0] as HTMLInputElement).checked).toBe(true);
  },
};

export const Focus: Story = {
  args: { label: "Focus me" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("radio");
    await userEvent.tab();
    await expect(document.activeElement).toBe(input);
    const indicator = canvasElement.querySelector(".ds-radiobutton__indicator");
    await expect(indicator).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { label: "Disabled", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("radio") as HTMLInputElement;
    await expect(input.disabled).toBe(true);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
        <RadioButton label="Unchecked" />
        <RadioButton label="Checked" defaultChecked />
        <RadioButton label="Disabled" disabled />
      </div>
      <RadioButton
        label="Group"
        items={[
          { value: "1", label: "One" },
          { value: "2", label: "Two" },
          { value: "3", label: "Three" },
        ]}
        defaultSelected="1"
      />
    </div>
  ),
};
