import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { StayCard } from "./StayCard";

const meta = {
  title: "StayCard",
  component: StayCard,
  tags: ["autodocs"],
} satisfies Meta<typeof StayCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("ds-staycard");
    await expect(card).toBeInTheDocument();
  },
};
