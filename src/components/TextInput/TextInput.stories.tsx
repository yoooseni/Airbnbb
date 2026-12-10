import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TextInput } from "./TextInput";

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M13.333 2.00008H12.6663V0.666748H11.333V2.00008H4.66634V0.666748H3.33301V2.00008H2.66634C1.93301 2.00008 1.33301 2.60008 1.33301 3.33341V14.0001C1.33301 14.7334 1.93301 15.3334 2.66634 15.3334H13.333C14.0663 15.3334 14.6663 14.7334 14.6663 14.0001V3.33341C14.6663 2.60008 14.0663 2.00008 13.333 2.00008ZM13.333 14.0001H2.66634V5.33342H13.333V14.0001Z" fill="currentColor" />
    </svg>
  );
}

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Label", placeholder: "Placeholder text", helperText: "Optional helper text" },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
    endContent: { control: false },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const WithIcon: Story = {
  args: {
    endContent: <CalendarIcon />,
  },
};

export const Invalid: Story = {
  args: {
    invalid: true,
    helperText: "Error message",
  },
};

export const InvalidWithIcon: Story = {
  args: {
    invalid: true,
    helperText: "Error message",
    endContent: <CalendarIcon />,
  },
};

export const NoLabel: Story = {
  args: {
    label: undefined,
    placeholder: "Placeholder text",
  },
};

export const NoHelperText: Story = {
  args: {
    helperText: undefined,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

/** All Figma variant combinations: Label × Helper Text × Icon × Status */
export const FigmaMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      {/* Label=on, Helper=on, Icon=on */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label · Helper · Icon — Default</p>
        <TextInput label="Label" helperText="Optional helper text" endContent={<CalendarIcon />} />
      </div>
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label · Helper · Icon — Error</p>
        <TextInput label="Label" helperText="Error message" invalid endContent={<CalendarIcon />} />
      </div>

      {/* Label=on, Helper=on, Icon=off */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label · Helper — Default</p>
        <TextInput label="Label" helperText="Optional helper text" />
      </div>
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label · Helper — Error</p>
        <TextInput label="Label" helperText="Error message" invalid />
      </div>

      {/* Label=on, Helper=off, Icon=on */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label · Icon — Default</p>
        <TextInput label="Label" endContent={<CalendarIcon />} />
      </div>

      {/* Label=on, Helper=off, Icon=off */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Label only — Default</p>
        <TextInput label="Label" />
      </div>

      {/* Label=off, Helper=on, Icon=on */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Helper · Icon — Default</p>
        <TextInput helperText="Optional helper text" endContent={<CalendarIcon />} />
      </div>

      {/* Label=off, Helper=on, Icon=off */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Helper only — Default</p>
        <TextInput helperText="Optional helper text" />
      </div>

      {/* Label=off, Helper=off, Icon=on */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Icon only — Default</p>
        <TextInput endContent={<CalendarIcon />} />
      </div>

      {/* Label=off, Helper=off, Icon=off */}
      <div>
        <p style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>Bare — Default</p>
        <TextInput />
      </div>
    </div>
  ),
};
