import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { DropdownMenu } from "./DropdownMenu";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { story: { inline: false, iframeHeight: 300 } },
  },
  args: {
    items: [
      { value: "option1", label: "Option 1" },
      { value: "option2", label: "Option 2" },
      { value: "option3", label: "Option 3" },
    ],
    selected: undefined,
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown-menu")).toBeInTheDocument();
  },
};

export const WithSelection: Story = {
  args: { selected: "option2" },
};

export const NoIcons: Story = {
  args: {
    items: [
      { value: "option1", label: "Option 1", icon: false },
      { value: "option2", label: "Option 2", icon: false },
      { value: "option3", label: "Option 3", icon: false },
    ],
  },
};
