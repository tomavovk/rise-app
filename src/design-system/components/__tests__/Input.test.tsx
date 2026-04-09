import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Input } from "../Input";

describe("Input", () => {
  it("renders label and associates it with the input", () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText("Email")).toBeDefined();
  });

  it("shows error message when errorText is set", () => {
    render(<Input errorText="Required" />);
    expect(screen.getByText("Required")).toBeDefined();
  });

  it("shows helper text when helperText is set", () => {
    render(<Input helperText="Use your work email" />);
    expect(screen.getByText("Use your work email")).toBeDefined();
  });

  it("error message takes priority over helper text", () => {
    render(<Input errorText="Required" helperText="Use your work email" />);
    expect(screen.getByText("Required")).toBeDefined();
    expect(screen.queryByText("Use your work email")).toBeNull();
  });

  it("is disabled when disabled prop is set", () => {
    render(<Input disabled />);
    expect((screen.getByRole("textbox") as HTMLInputElement).disabled).toBe(true);
  });

  it("applies full-width class to root", () => {
    const { container } = render(<Input fullWidth />);
    expect((container.firstChild as HTMLElement).className).toContain("rssc-input-root--full-width");
  });

  it("sets data-invalid attribute when errorText is provided", () => {
    const { container } = render(<Input errorText="Bad" />);
    expect((container.firstChild as HTMLElement).getAttribute("data-invalid")).toBe("true");
  });
});
