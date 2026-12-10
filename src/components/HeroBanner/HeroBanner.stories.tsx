import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";
import { HeroBanner } from "./HeroBanner";

const meta = {
  title: "HeroBanner",
  component: HeroBanner,
  tags: ["autodocs"],
} satisfies Meta<typeof HeroBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Start Your Trip with Airbnb",
    categoryItems: [
      { id: "all", label: "All", iconSrc: "/service-tab-all.svg" },
      { id: "homes", label: "Homes", iconSrc: "/service-tab-homes.svg" },
      { id: "hotels", label: "Hotels", iconSrc: "/service-tab-hotels.svg" },
      { id: "experiences", label: "Experiences", iconSrc: "/service-tab-experiences.svg" },
      { id: "services", label: "Services" },
    ],
    defaultCategory: "all",
  },
  play: async ({ canvas }) => {
    const hero = canvas.getByTestId("ds-hero");
    await expect(hero).toBeInTheDocument();
  },
};
