import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "highlight",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["highlight", "cancelation"] },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlight: Story = {
  args: {
    variant: "highlight",
    children: (
      <>
        <strong>This is a rare find. </strong>
        <span>Hope's place on Airbnb is usually fully booked.</span>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByTestId("ds-callout");
    await expect(el).toBeInTheDocument();
    await expect(el.querySelector(".ds-callout__icon")).toBeInTheDocument();
  },
};

export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    children: (
      <>
        <p
          style={{
            margin: 0,
            color: "var(--color-danger)",
            fontSize: "var(--text-type-body-copy-12pt-regular)",
            fontWeight: "var(--font-weight-type-body-copy-12pt-regular)",
          }}
        >
          CANCELED
        </p>
        <p style={{ margin: 0, fontWeight: "var(--font-weight-type-body-copy-16pt-semibold)", fontSize: "var(--text-type-body-copy-16pt-semibold)" }}>
          tiny house, tiny farm
        </p>
        <p style={{ margin: 0, fontSize: "var(--text-type-body-copy-12pt-regular)", fontWeight: "var(--font-weight-regular)" }}>
          Reservation code: XMPQKAPZ6D
        </p>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByTestId("ds-callout");
    await expect(el).toBeInTheDocument();
    await expect(el.querySelector(".ds-callout__image-placeholder")).toBeInTheDocument();
  },
};

export const CancelationWithImage: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    image: (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "var(--color-surface)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          color: "var(--color-text-secondary)",
        }}
      >
        108 × 72
      </div>
    ),
    children: (
      <>
        <p
          style={{
            margin: 0,
            color: "var(--color-danger)",
            fontSize: "var(--text-type-body-copy-12pt-regular)",
            fontWeight: "var(--font-weight-type-body-copy-12pt-regular)",
          }}
        >
          CANCELED
        </p>
        <p style={{ margin: 0, fontWeight: "var(--font-weight-type-body-copy-16pt-semibold)", fontSize: "var(--text-type-body-copy-16pt-semibold)" }}>
          tiny house, tiny farm
        </p>
        <p style={{ margin: 0, fontSize: "var(--text-type-body-copy-12pt-regular)", fontWeight: "var(--font-weight-regular)" }}>
          Reservation code: XMPQKAPZ6D
        </p>
      </>
    ),
  },
};

/** Both Figma variants side by side for visual comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Callout variant="highlight">
        <strong>This is a rare find. </strong>
        <span>Hope's place on Airbnb is usually fully booked.</span>
      </Callout>
      <Callout
        variant="cancelation"
        title="Your reservation"
      >
        <p
          style={{
            margin: 0,
            color: "var(--color-danger)",
            fontSize: "var(--text-type-body-copy-12pt-regular)",
            fontWeight: "var(--font-weight-type-body-copy-12pt-regular)",
          }}
        >
          CANCELED
        </p>
        <p style={{ margin: 0, fontWeight: "var(--font-weight-type-body-copy-16pt-semibold)", fontSize: "var(--text-type-body-copy-16pt-semibold)" }}>
          tiny house, tiny farm
        </p>
        <p style={{ margin: 0, fontSize: "var(--text-type-body-copy-12pt-regular)", fontWeight: "var(--font-weight-regular)" }}>
          Reservation code: XMPQKAPZ6D
        </p>
      </Callout>
    </div>
  ),
};
