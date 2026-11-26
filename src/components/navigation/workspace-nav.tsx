"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, CalendarDays, ClipboardCheck, BarChart3, Settings, Building2, Shield, FileClock, UserRoundCog } from "lucide-react";
import { cn } from "@/lib/utils";

const choirItems = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Sessions", href: "/sessions", icon: CalendarDays },
  { label: "Members", href: "/members", icon: Users },
  { label: "Attendance", href: "/attendance/history", icon: ClipboardCheck },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Committee", href: "/committee", icon: UserRoundCog },
  { label: "Choir", href: "/choir", icon: Building2 },
  { label: "Audit logs", href: "/audit-logs", icon: FileClock },
];

const adminItems = [
  { label: "Home", href: "/admin/dashboard", icon: Home },
  { label: "Choirs", href: "/admin/choirs", icon: Building2 },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Assignments", href: "/admin/assignments", icon: ClipboardCheck },
  { label: "Presidents", href: "/admin/presidents", icon: UserRoundCog },
  { label: "Audit logs", href: "/admin/audit-logs", icon: FileClock },
];

export function WorkspaceNav({ admin = false }: { admin?: boolean }) {
  const pathname = usePathname();
  const items = admin ? adminItems : choirItems;
  return (
    <>
      <nav className="randa-desktop-nav" aria-label={admin ? "Platform navigation" : "Choir navigation"}>
        {items.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== (admin ? "/admin/dashboard" : "/dashboard") && pathname.startsWith(`${href}/`));
          return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("randa-nav-link", active && "is-active")}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></Link>;
        })}
      </nav>
      <nav className="randa-mobile-nav" aria-label="Primary navigation">
        {items.slice(0, 3).map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("randa-mobile-nav-link", active && "is-active")}><span className="randa-mobile-icon"><Icon size={19} strokeWidth={1.8} /></span><span>{label}</span></Link>;
        })}
      </nav>
    </>
  );
}
