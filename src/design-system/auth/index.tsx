"use client";

import * as React from "react";

export type AppRole = "manager" | "coach" | "staff" | "member" | "kiosk";
export type AuthStatus = "loading" | "authenticated" | "anonymous";

export type AuthUser = {
  id: string;
  name?: string;
  role: AppRole;
};

export type AuthContextValue = {
  status: AuthStatus;
  user: AuthUser | null;
};

export const defaultRoleHomePath: Record<AppRole, string> = {
  manager: "/people",
  coach: "/coach",
  staff: "/classes",
  member: "/schedule",
  kiosk: "/kiosk",
};

export type RouteAccessMap = Record<string, readonly AppRole[]>;

export function canAccessRoute(role: AppRole, allowedRoles?: readonly AppRole[]) {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.includes(role);
}

export function getRoleHomePath(role: AppRole, overrides?: Partial<Record<AppRole, string>>) {
  return overrides?.[role] ?? defaultRoleHomePath[role];
}

export function resolveRoleRedirect(options: {
  accessMap?: RouteAccessMap;
  homePaths?: Partial<Record<AppRole, string>>;
  requestedPath?: string | null;
  role: AppRole;
}) {
  const { accessMap, homePaths, requestedPath, role } = options;

  if (requestedPath && accessMap?.[requestedPath] && canAccessRoute(role, accessMap[requestedPath])) {
    return requestedPath;
  }

  return getRoleHomePath(role, homePaths);
}

const AuthContext = React.createContext<AuthContextValue>({
  status: "anonymous",
  user: null,
});

export type AuthProviderProps = {
  children: React.ReactNode;
  status: AuthStatus;
  user: AuthUser | null;
};

export function AuthProvider({ children, status, user }: AuthProviderProps) {
  return <AuthContext.Provider value={{ status, user }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return React.useContext(AuthContext);
}

export type RoleGateProps = {
  allowedRoles: readonly AppRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function RoleGate({ allowedRoles, children, fallback = null }: RoleGateProps) {
  const { user } = useAuth();

  if (!user) return <>{fallback}</>;
  if (!canAccessRoute(user.role, allowedRoles)) return <>{fallback}</>;

  return <>{children}</>;
}
