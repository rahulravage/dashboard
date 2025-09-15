"use client"

import Link from "next/link"
import {
  FileText,
  PanelLeft,
  Bell,
  MessageSquare,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import AppSidebar from "./sidebar"
import { useSidebar } from "../ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

export default function Header() {
  const { isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 bg-background px-4 sm:px-6">
      {!isMobile && (
         <div className="flex-1">
            <h1 className="text-xl font-semibold">Hi, Welcome back</h1>
         </div>
      )}
       <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs p-0">
          <AppSidebar isMobile={true} />
        </SheetContent>
      </Sheet>
      
      <div className="flex items-center gap-4 ml-auto">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full">
            <MessageSquare className="h-5 w-5" />
            <span className="sr-only">Messages</span>
        </Button>
        <Avatar>
            <AvatarImage src="https://picsum.photos/seed/1/32/32" />
            <AvatarFallback>AV</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
