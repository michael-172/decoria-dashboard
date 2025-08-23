"use client";

import { Input } from "@/components/ui/input";
import { Bell, Mail, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebarStore } from "@/lib/store/sidebarStore";
import { UserNav } from "./UserNav";

const Header = () => {
  const { toggle } = useSidebarStore();
  return (
    <header className="sticky top-0 z-30 flex w-full items-center justify-between bg-white px-6 py-4 dark:bg-gray-950 dark:border-b dark:border-gray-800">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search product..."
            className="w-full rounded-lg bg-gray-100 pl-10 dark:bg-gray-800 md:w-80"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Mail className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
        <UserNav />
      </div>

      <Button
        className="md:hidden"
        variant="ghost"
        size="icon"
        onClick={toggle}
      >
        <Menu className="cursor-pointer h-6 w-6" />
      </Button>
    </header>
  );
};

export default Header;
