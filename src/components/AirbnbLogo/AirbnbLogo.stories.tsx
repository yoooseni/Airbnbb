import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { AirbnbLogo } from "./AirbnbLogo";

const meta = {
  title: "AirbnbLogo",
  component: AirbnbLogo,
  tags: ["autodocs"],
} satisfies Meta<typeof AirbnbLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const logo = canvas.getByTestId("ds-airbnb-logo");
    await expect(logo).toBeInTheDocument();
    const img = canvas.getByRole("img", { name: /airbnb/i });
    await expect(img).toBeInTheDocument();
  },
};
