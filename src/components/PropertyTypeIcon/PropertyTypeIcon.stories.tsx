import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PropertyTypeIcon } from "./PropertyTypeIcon";
import type { PropertyIconType } from "./PropertyTypeIcon";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-3911";

const iconTypes: PropertyIconType[] = ["house", "apartment", "guesthouse", "hotel"];

const meta = {
  title: "Components/PropertyTypeIcon",
  component: PropertyTypeIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { type: "house" },
  argTypes: {
    type: { control: "select", options: iconTypes },
  },
} satisfies Meta<typeof PropertyTypeIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const House: Story = {
  args: { type: "house" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-property-type-icon")).toBeInTheDocument();
  },
};

export const Apartment: Story = { args: { type: "apartment" } };
export const Guesthouse: Story = { args: { type: "guesthouse" } };
export const Hotel: Story = { args: { type: "hotel" } };

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {iconTypes.map((type) => (
        <PropertyTypeIcon key={type} type={type} />
      ))}
    </div>
  ),
};
