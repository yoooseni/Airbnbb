import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SleepAreaIcon } from "./SleepAreaIcon";
import type { SleepBedType } from "./SleepAreaIcon";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-3680";

const bedTypes: SleepBedType[] = ["single-bed", "crib", "living-room", "bunk-bed", "queen-bed"];

const meta = {
  title: "Components/SleepAreaIcon",
  component: SleepAreaIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { type: "single-bed" },
  argTypes: {
    type: { control: "select", options: bedTypes },
  },
} satisfies Meta<typeof SleepAreaIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleBed: Story = {
  args: { type: "single-bed" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-sleep-area-icon")).toBeInTheDocument();
  },
};

export const Crib: Story = { args: { type: "crib" } };
export const LivingRoom: Story = { args: { type: "living-room" } };
export const BunkBed: Story = { args: { type: "bunk-bed" } };
export const QueenBed: Story = { args: { type: "queen-bed" } };

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {bedTypes.map((type) => (
        <SleepAreaIcon key={type} type={type} />
      ))}
    </div>
  ),
};
