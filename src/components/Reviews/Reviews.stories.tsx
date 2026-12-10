import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Reviews } from "./Reviews";

const FIGMA_URL =
  "https://www.figma.com/design/HtS9bMxdhQ0I4W43kETU48/Airbnb-UI-Kit--Community---Copy-?node-id=234-2300";

const defaultRatings = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

const meta = {
  title: "Components/Reviews",
  component: Reviews,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { variant: "review" },
  argTypes: {
    variant: { control: "select", options: ["review", "review-scale"] },
    authorName: { control: "text" },
    date: { control: "text" },
    comment: { control: "text" },
    avatarSrc: { control: "text" },
    avatarAlt: { control: "text" },
    ratings: { control: "object" },
  },
} satisfies Meta<typeof Reviews>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Review: Story = {
  args: {
    variant: "review",
    authorName: "Hanna",
    date: "January 2023",
    comment:
      "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
    await expect(canvas.getByText("Hanna")).toBeInTheDocument();
    await expect(canvas.getByText("January 2023")).toBeInTheDocument();
  },
};

export const ReviewScale: Story = {
  args: {
    variant: "review-scale",
    ratings: defaultRatings,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Reviews
        variant="review"
        authorName="Hanna"
        date="January 2023"
        comment="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
      />
      <Reviews variant="review-scale" ratings={defaultRatings} />
    </div>
  ),
};
