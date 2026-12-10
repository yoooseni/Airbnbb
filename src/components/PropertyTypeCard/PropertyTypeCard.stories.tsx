import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PropertyTypeCard } from "./PropertyTypeCard";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-2853";

const meta = {
  title: "Components/PropertyTypeCard",
  component: PropertyTypeCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { iconType: "house", label: "House", onClick: fn() },
  argTypes: {
    iconType: { control: "select", options: ["house", "apartment", "guesthouse", "hotel"] },
    label: { control: "text" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof PropertyTypeCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { iconType: "house", label: "House" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-property-type-card")).toBeInTheDocument();
  },
};

export const Selected: Story = {
  args: { iconType: "house", label: "House", selected: true },
};

export const Click: Story = {
  args: { iconType: "house", label: "House", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type-card");
    await userEvent.click(card);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Focus: Story = {
  args: { iconType: "house", label: "House" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-property-type-card");
    await userEvent.tab();
    await expect(document.activeElement).toBe(card);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <PropertyTypeCard iconType="house" label="House" />
      <PropertyTypeCard iconType="house" label="House" selected />
    </div>
  ),
};
