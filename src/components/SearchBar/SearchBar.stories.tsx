import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=235-2441";

const meta = {
  title: "Components/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Navigation search bar with three variants: Main (full header), Stays (compact pill), Expanded (detailed search fields).",
      },
    },
  },
  args: { type: "main", onSearch: fn(), onGlobeClick: fn() },
  argTypes: {
    type: { control: "inline-radio", options: ["main", "stays", "expanded"] },
    logoSrc: { control: "text" },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { type: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const Stays: Story = {
  args: { type: "stays" },
  parameters: { layout: "centered" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const Expanded: Story = {
  args: { type: "expanded" },
  parameters: { layout: "centered" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const searchBtn = canvas.getByLabelText("Search");
    await userEvent.click(searchBtn);
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
  },
};

export const GlobeClick: Story = {
  args: { type: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const globeBtn = canvas.getByLabelText("Language selection");
    await userEvent.click(globeBtn);
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
  },
};

/** All Figma variants side by side for visual comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 32 }}>
      <div>
        <h3 style={{ marginBottom: 8, fontFamily: "var(--font-sans)" }}>Main Navigation</h3>
        <SearchBar type="main" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8, fontFamily: "var(--font-sans)" }}>Stays Navigation</h3>
        <SearchBar type="stays" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8, fontFamily: "var(--font-sans)" }}>Expanded Stays Navigation</h3>
        <SearchBar type="expanded" />
      </div>
    </div>
  ),
};
