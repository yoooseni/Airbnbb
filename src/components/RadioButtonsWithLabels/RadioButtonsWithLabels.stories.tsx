import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RadioButtonsWithLabels } from "./RadioButtonsWithLabels";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=213-1943";

const meta = {
  title: "Components/RadioButtonsWithLabels",
  component: RadioButtonsWithLabels,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { label: "Keypad", name: "entry" },
  argTypes: {
    label: { control: "text" },
    subtext: { control: "text" },
  },
} satisfies Meta<typeof RadioButtonsWithLabels>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Keypad" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobuttonswithlabels")).toBeInTheDocument();
    await expect(canvas.getByText("Keypad")).toBeInTheDocument();
  },
};

export const WithSubtext: Story = {
  args: {
    label: "Keypad",
    subtext: "Guests can open the door with a code",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobuttonswithlabels")).toBeInTheDocument();
    await expect(canvas.getByText("Keypad")).toBeInTheDocument();
    await expect(canvas.getByText("Guests can open the door with a code")).toBeInTheDocument();
  },
};

export const Checked: Story = {
  args: { label: "Keypad", defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("radio") as HTMLInputElement;
    await expect(input.checked).toBe(true);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <RadioButtonsWithLabels label="Keypad" name="entry" />
      <RadioButtonsWithLabels
        label="Keypad"
        subtext="Guests can open the door with a code"
        name="entry"
        defaultChecked
      />
    </div>
  ),
};
