import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/** Demo-only workspace session. There is no real authentication in this app. */
export type WorkspaceRole = "admin" | "creator";

export const roleLabels: Record<WorkspaceRole, string> = {
  admin: "Service Administrator",
  creator: "Content Creator",
};

export interface DemoUser {
  name: string;
  firstName: string;
  initials: string;
  email: string;
  title: string;
}

interface WorkspaceValue {
  user: DemoUser;
  role: WorkspaceRole;
  setRole: (role: WorkspaceRole) => void;
  updateUser: (patch: Partial<Pick<DemoUser, "name" | "email" | "title">>) => void;
}

const WorkspaceContext = createContext<WorkspaceValue | null>(null);

const defaultUser: DemoUser = {
  name: "Hasina Begum",
  firstName: "Hasina",
  initials: "HB",
  email: "hasina@sholok.com",
  title: "Head of Digital Services",
};

function initialsOf(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "S"
  );
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<WorkspaceRole>("admin");
  const [user, setUser] = useState<DemoUser>(defaultUser);

  const value = useMemo<WorkspaceValue>(
    () => ({
      user,
      role,
      setRole: (next) => {
        setRoleState(next);
      },
      updateUser: (patch) =>
        setUser((u) => {
          const name = patch.name?.trim() || u.name;
          return {
            ...u,
            ...patch,
            name,
            firstName: name.split(/\s+/)[0] ?? name,
            initials: initialsOf(name),
          };
        }),
    }),
    [role, user],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return ctx;
}
