import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";

describe("Button", () => {
  it("renders with label", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeDefined();
  });

  it("is disabled when disabled prop is true", () => {
    render(<Button disabled>Save</Button>);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });

  it("is disabled when loading", () => {
    render(<Button loading>Save</Button>);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });

  it("applies full-width class", () => {
    render(<Button fullWidth>Save</Button>);
    expect(screen.getByRole("button").className).toContain("rssc-button--full-width");
  });

  it("does not render trailing icon when loading", () => {
    const icon = <span data-testid="trailing" />;
    render(<Button loading trailingIcon={icon}>Save</Button>);
    expect(screen.queryByTestId("trailing")).toBeNull();
  });

  it("defaults type to button", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("button");
  });
});
