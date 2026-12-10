import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { SiteFooter } from "./SiteFooter";

const meta = {
  title: "SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const footer = canvas.getByTestId("ds-sitefooter");
    await expect(footer).toBeInTheDocument();
  },
};
