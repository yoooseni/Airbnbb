import { expect, fn } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { Login } from "./Login";

const meta = {
  title: "Login",
  component: Login,
  tags: ["autodocs"],
} satisfies Meta<typeof Login>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onMenuClick: fn(),
  },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole("button", { name: /menu/i });
    await expect(button).toBeInTheDocument();
    await button.click();
    await expect(args.onMenuClick).toHaveBeenCalledOnce();
  },
};
