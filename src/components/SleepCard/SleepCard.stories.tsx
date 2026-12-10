import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SleepCard } from "./SleepCard";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-3666";

const meta = {
  title: "Components/SleepCard",
  component: SleepCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { bedType: "queen-bed", title: "Bedroom 1", subtitle: "1 queen bed" },
  argTypes: {
    bedType: { control: "select", options: ["single-bed", "crib", "living-room", "bunk-bed", "queen-bed"] },
    title: { control: "text" },
    subtitle: { control: "text" },
  },
} satisfies Meta<typeof SleepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { bedType: "queen-bed", title: "Bedroom 1", subtitle: "1 queen bed" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-sleep-card")).toBeInTheDocument();
    await expect(canvas.getByText("Bedroom 1")).toBeInTheDocument();
    await expect(canvas.getByText("1 queen bed")).toBeInTheDocument();
  },
};

export const SingleBed: Story = {
  args: { bedType: "single-bed", title: "Bedroom 2", subtitle: "2 single beds" },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <SleepCard bedType="queen-bed" title="Bedroom 1" subtitle="1 queen bed" />
      <SleepCard bedType="single-bed" title="Bedroom 2" subtitle="2 single beds" />
    </div>
  ),
};
