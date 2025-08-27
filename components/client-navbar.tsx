"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Bell,
  Box,
  ClipboardList,
  FileText,
  Home,
  MessageSquarePlus,
  Settings,
  ShoppingCart,
  Clock,
  User,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { name: "Dashboard", href: "/client", icon: Home },
  { name: "Place Order", href: "/client/place-order", icon: ShoppingCart },
  { name: "Order History", href: "/client/order-history", icon: ClipboardList },
  { name: "Live Tracking", href: "/client/tracking", icon: Clock },
  { name: "Inventory", href: "/client/inventory", icon: Box },
  { name: "Requests", href: "/client/requests", icon: MessageSquarePlus },
  { name: "Reports", href: "/client/reports", icon: BarChart3 },
  { name: "Settings", href: "/client/settings", icon: Settings },
];

export function ClientNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/client" className="flex items-center gap-2">
            <span className="font-bold text-xl">Foodland</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href);
            return (
              <Button
                key={item.name}
                asChild
                variant={isActive ? "secondary" : "ghost"}
                size="sm"
                className="font-medium"
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              </Button>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge
                  className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center"
                  variant="destructive"
                >
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px]">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="flex flex-col gap-2 py-2 max-h-[300px] overflow-y-auto">
                <div className="flex items-start gap-2 p-2 hover:bg-muted/50 rounded-md">
                  <div className="h-2 w-2 mt-1.5 rounded-full bg-primary"></div>
                  <div>
                    <p className="text-sm font-medium">
                      Order #1234 is out for delivery
                    </p>
                    <p className="text-xs text-muted-foreground">
                      2 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 hover:bg-muted/50 rounded-md">
                  <div className="h-2 w-2 mt-1.5 rounded-full bg-primary"></div>
                  <div>
                    <p className="text-sm font-medium">
                      New items added to inventory
                    </p>
                    <p className="text-xs text-muted-foreground">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 hover:bg-muted/50 rounded-md">
                  <div className="h-2 w-2 mt-1.5 rounded-full bg-primary"></div>
                  <div>
                    <p className="text-sm font-medium">
                      Your request #5678 has been approved
                    </p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
              </div>
              <DropdownMenuSeparator />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-center"
              >
                View all notifications
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage src="/placeholder-user.jpg" alt="User" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
