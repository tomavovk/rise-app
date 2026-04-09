import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  AuthProvider,
  RoleGate,
  canAccessRoute,
  getRoleHomePath,
  resolveRoleRedirect,
} from "../index";

describe("canAccessRoute", () => {
  it("allows access when no roles are specified", () => {
    expect(canAccessRoute("member")).toBe(true);
  });

  it("allows access when allowed roles array is empty", () => {
    expect(canAccessRoute("member", [])).toBe(true);
  });

  it("allows access when role is in the allowed list", () => {
    expect(canAccessRoute("manager", ["manager", "coach"])).toBe(true);
  });

  it("blocks access when role is not in the allowed list", () => {
    expect(canAccessRoute("member", ["manager", "coach"])).toBe(false);
  });
});

describe("getRoleHomePath", () => {
  it("returns correct default paths", () => {
    expect(getRoleHomePath("manager")).toBe("/people");
    expect(getRoleHomePath("coach")).toBe("/coach");
    expect(getRoleHomePath("staff")).toBe("/classes");
    expect(getRoleHomePath("member")).toBe("/schedule");
    expect(getRoleHomePath("kiosk")).toBe("/kiosk");
  });

  it("applies overrides when provided", () => {
    expect(getRoleHomePath("manager", { manager: "/dashboard" })).toBe("/dashboard");
  });

  it("falls back to default when override does not cover the role", () => {
    expect(getRoleHomePath("coach", { manager: "/dashboard" })).toBe("/coach");
  });
});

describe("resolveRoleRedirect", () => {
  it("returns home path when no requested path is given", () => {
    expect(resolveRoleRedirect({ role: "coach" })).toBe("/coach");
  });

  it("returns requested path when role has access", () => {
    const accessMap = { "/members": ["manager", "staff"] as const };
    expect(
      resolveRoleRedirect({ role: "manager", accessMap, requestedPath: "/members" }),
    ).toBe("/members");
  });

  it("falls back to home when role lacks access to requested path", () => {
    const accessMap = { "/members": ["manager"] as const };
    expect(
      resolveRoleRedirect({ role: "member", accessMap, requestedPath: "/members" }),
    ).toBe("/schedule");
  });
});

describe("RoleGate", () => {
  it("renders children when role is allowed", () => {
    render(
      <AuthProvider status="authenticated" user={{ id: "1", role: "manager" }}>
        <RoleGate allowedRoles={["manager", "coach"]}>
          <span data-testid="content">allowed</span>
        </RoleGate>
      </AuthProvider>,
    );
    expect(screen.getByTestId("content")).toBeDefined();
  });

  it("renders fallback when role is not allowed", () => {
    render(
      <AuthProvider status="authenticated" user={{ id: "1", role: "member" }}>
        <RoleGate allowedRoles={["manager"]} fallback={<span data-testid="fallback">denied</span>}>
          <span data-testid="content">allowed</span>
        </RoleGate>
      </AuthProvider>,
    );
    expect(screen.queryByTestId("content")).toBeNull();
    expect(screen.getByTestId("fallback")).toBeDefined();
  });

  it("renders nothing when there is no authenticated user", () => {
    render(
      <AuthProvider status="anonymous" user={null}>
        <RoleGate allowedRoles={["manager"]}>
          <span data-testid="content">allowed</span>
        </RoleGate>
      </AuthProvider>,
    );
    expect(screen.queryByTestId("content")).toBeNull();
  });
});
