import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { PillTabs } from "./PillTabs";
import { Icon } from "../Icon/Icon";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=237-2219";

const defaultItems = [
  { id: "dates", label: "Choose dates" },
  { id: "flexible", label: "I'm flexible" },
];

const meta = {
  title: "Components/PillTabs",
  component: PillTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { items: defaultItems, defaultTab: "flexible", onTabChange: fn() },
  argTypes: {
    label: { control: "text" },
  },
} satisfies Meta<typeof PillTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { items: defaultItems, defaultTab: "flexible" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-pilltabs")).toBeInTheDocument();
    const tabs = canvas.getAllByRole("tab");
    await expect(tabs).toHaveLength(2);
  },
};

export const Focus: Story = {
  args: { items: defaultItems, defaultTab: "flexible" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const activeTab = canvas.getByRole("tab", { selected: true });
    await userEvent.tab();
    await expect(document.activeElement).toBe(activeTab);
  },
};

export const Click: Story = {
  args: { items: defaultItems, defaultTab: "dates", onTabChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const flexibleTab = canvas.getByText("I'm flexible");
    await userEvent.click(flexibleTab);
    await expect(args.onTabChange).toHaveBeenCalledWith("flexible");
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <PillTabs items={defaultItems} defaultTab="flexible" />
      <div data-testid="ds-pilltabs">
        <Icon name="home" decorative />
      </div>
    </div>
  ),
};
