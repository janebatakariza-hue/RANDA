import { ApplicationShell } from "@/components/layout/application-shell";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ApplicationShell admin>{children}</ApplicationShell>;
}
