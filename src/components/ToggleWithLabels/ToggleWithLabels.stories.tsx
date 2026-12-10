import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ToggleWithLabels } from "./ToggleWithLabels";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=218-1869";

const meta = {
  title: "Components/ToggleWithLabels",
  component: ToggleWithLabels,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { label: "Translation", onCheckedChange: fn() },
  argTypes: {
    label: { control: "text" },
    subtext: { control: "text" },
  },
} satisfies Meta<typeof ToggleWithLabels>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Translation" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-togglewithlabels")).toBeInTheDocument();
    await expect(canvas.getByText("Translation")).toBeInTheDocument();
  },
};

export const WithSubtext: Story = {
  args: {
    label: "Translation",
    subtext: "Automatically translate descriptions and reviews to English",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-togglewithlabels")).toBeInTheDocument();
    await expect(canvas.getByText("Translation")).toBeInTheDocument();
    await expect(canvas.getByText("Automatically translate descriptions and reviews to English")).toBeInTheDocument();
  },
};

export const Checked: Story = {
  args: { label: "Translation", defaultChecked: true, onCheckedChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByTestId("ds-toggle");
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await userEvent.click(toggle);
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <ToggleWithLabels label="Translation" />
      <ToggleWithLabels
        label="Translation"
        subtext="Automatically translate descriptions and reviews to English"
        defaultChecked
      />
    </div>
  ),
};
