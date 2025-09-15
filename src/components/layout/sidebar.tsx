"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  LayoutGrid,
  BarChart3,
  FileText,
  Bell,
  UsersRound,
  Settings,
  LogOut,
  Moon,
} from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useSidebar } from "../ui/sidebar";
import { Button } from "../ui/button";

const navItems = [
  { href: "/", icon: LayoutGrid, label: "Dashboard" },
  { href: "#", icon: BarChart3, label: "Analytics" },
  { href: "#", icon: FileText, label: "Reports" },
  { href: "#", icon: UsersRound, label: "Teams" },
  { href: "#", icon: Bell, label: "Alerts" },
];

const bottomNavItems = [
    { href: "#", icon: Settings, label: "Settings" },
    { href: "#", icon: LogOut, label: "Logout" },
]

export default function AppSidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  const showText = !isMobile && state === 'expanded';

  const renderNavItems = (items: typeof navItems) => {
    return items.map((item) => (
      <Link
        key={item.label}
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
          pathname === item.href ? "bg-sidebar-accent text-primary font-medium" : "hover:bg-sidebar-accent/50",
          !showText && !isMobile && "justify-center"
        )}
      >
        <item.icon className={cn("h-5 w-5", pathname === item.href && "text-primary")} />
        {(showText || isMobile) && <span>{item.label}</span>}
      </Link>
    ));
  }

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground p-4 gap-4">
        <div className={cn("flex items-center gap-2", !showText && !isMobile && "justify-center")}>
             <Moon className="h-8 w-8 text-primary" />
             {(showText || isMobile) && <span className="text-xl font-bold">ValueVision</span>}
        </div>
        
        {!isMobile && (
            <div className="flex flex-col items-center gap-2 border-y border-border/10 py-4">
                <Avatar className="h-16 w-16">
                    <AvatarImage src="https://picsum.photos/seed/user/64/64" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                {showText && (
                    <>
                        <p className="font-semibold">John Doe</p>
                        <p className="text-sm text-muted-foreground">Admin</p>
                    </>
                )}
            </div>
        )}

        <nav className="flex flex-col gap-1">
            {renderNavItems(navItems)}
        </nav>
        
        <div className="mt-auto flex flex-col gap-1">
            {renderNavItems(bottomNavItems)}
        </div>
    </div>
  );
}
