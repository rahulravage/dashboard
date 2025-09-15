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
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

const navItems = [
  { href: "/", icon: LayoutGrid, label: "Dashboard" },
  { href: "#", icon: BarChart3, label: "Analysis" },
  { href: "#", icon: FileText, label: "Reports" },
  { href: "#", icon: Bell, label: "Alerts" },
  { href: "#", icon: UsersRound, label: "Teams" },
];

export default function AppSidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const mainNav = (
    <nav className={cn("flex flex-col items-center gap-4 px-2 sm:py-5", isMobile && "items-start px-4 py-5")}>
      <Link
        href="#"
        className={cn("group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base", isMobile && "hidden")}
      >
        <Shield className="h-4 w-4 transition-all group-hover:scale-110" />
        <span className="sr-only">ValueVision</span>
      </Link>

      {isMobile ? (
         <div className="flex items-center gap-2 mb-4">
             <Shield className="h-6 w-6 text-primary" />
             <span className="text-xl font-bold">ValueVision</span>
         </div>
      ) : null}

      {navItems.map((item) =>
        isMobile ? (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                pathname === item.href && "bg-muted text-primary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
        ) : (
          <TooltipProvider key={item.label}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                    pathname === item.href && "bg-accent text-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )
      )}
    </nav>
  );

  const settingsNav = (
    <nav className={cn("mt-auto flex flex-col items-center gap-4 px-2 sm:py-5", isMobile && "items-start px-4")}>
      {isMobile ? (
        <Link
              href="#"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
            >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      ) : (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
            >
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">Settings</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      )}
    </nav>
  );

  if (isMobile) {
    return (
        <>
        {mainNav}
        {settingsNav}
        </>
    )
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      {mainNav}
      {settingsNav}
    </aside>
  );
}
