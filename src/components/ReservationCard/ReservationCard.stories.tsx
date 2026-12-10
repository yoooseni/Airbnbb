import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { ReservationCard } from "./ReservationCard";

const meta = {
  title: "ReservationCard",
  component: ReservationCard,
  tags: ["autodocs"],
} satisfies Meta<typeof ReservationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("ds-reservationcard");
    await expect(card).toBeInTheDocument();
  },
};
