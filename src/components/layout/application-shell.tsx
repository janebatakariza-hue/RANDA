"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowLeft, Bell } from "lucide-react";
import { WorkspaceNav } from "@/components/navigation/workspace-nav";

export function ApplicationShell({ children, admin = false }: { children: React.ReactNode; admin?: boolean }) {
  const pathname = usePathname();
  const title = pathname.split("/").filter(Boolean).at(-1)?.replace(/-/g, " ") || "Home";
  return (
    <div className={admin ? "randa-shell randa-shell-admin" : "randa-shell"}>
      <aside className="randa-sidebar">
        <Link href={admin ? "/admin/dashboard" : "/dashboard"} className="randa-brand">
          <Image src="/randa-logo.png" alt="RANDA" width={44} height={44} priority />
          <span><strong>RANDA</strong><small>{admin ? "Platform Admin" : "Ebenezer Choir"}</small></span>
        </Link>
        <WorkspaceNav admin={admin} />
        <div className="randa-sidebar-footer"><span className="randa-avatar">{admin ? "SA" : "D"}</span><span><strong>{admin ? "Super Admin" : "Choir workspace"}</strong><small>Account</small></span><Menu size={17} /></div>
      </aside>
      <div className="randa-main">
        <header className="randa-mobile-header">
          <button aria-label="Go back" onClick={() => history.back()}><ArrowLeft size={19} /></button>
          <span>{title}</span>
          <button aria-label="Notifications"><Bell size={18} /></button>
        </header>
        <header className="randa-desktop-header"><span>{admin ? "Platform administration" : "Choir management system"}</span><button aria-label="Notifications"><Bell size={18} /></button></header>
        <main className="randa-page-container">{children}</main>
      </div>
      <WorkspaceNav admin={admin} />
    </div>
  );
}
