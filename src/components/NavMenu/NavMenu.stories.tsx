import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { NavMenu } from "./NavMenu";

const meta = {
  title: "Components/NavMenu",
  component: NavMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 350 } },
  },
  args: {
    items: [
      { label: "Sign up", bold: true },
      { label: "Log in" },
      { label: "Host your home" },
      { label: "Host an experience" },
      { label: "Help" },
    ],
    dividers: [1],
  },
} satisfies Meta<typeof NavMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-nav-menu")).toBeInTheDocument();
  },
};

export const NoDividers: Story = {
  args: { dividers: [] },
};
