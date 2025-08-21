"use client";

import Link from "next/link";
import NavLinks from "./NavLinks";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { useSidebarStore } from "@/lib/store/sidebarStore";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const { isOpen } = useSidebarStore();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col gap-4 border-r bg-white p-4 dark:bg-gray-950 dark:border-gray-800 transition-all duration-300 ease-in-out",
        isOpen ? "w-72" : "w-20"
      )}
    >
      {/* Logo */}
      <div className={cn("transition-all", !isOpen && "px-0")}>
        <Link href="/">
          <Image
            src="/images/Logo-Transparent.png"
            alt="Kanky Store"
            width={isOpen ? 100 : 40}
            height={isOpen ? 100 : 40}
            className="mx-auto"
          />
        </Link>
      </div>

      {/* Company */}
      <div
        className={cn(
          "flex items-center gap-3 rounded-lg bg-gray-100 p-4 dark:bg-gray-800 transition-all",
          !isOpen && "p-2 justify-center"
        )}
      >
        <Avatar>
          <AvatarImage src="/images/Logo.png" alt="Kanky Store" />
          <AvatarFallback>KS</AvatarFallback>
        </Avatar>
        <div className={cn(isOpen ? "block" : "hidden")}>
          <p className="font-semibold">Kanky Store</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <h2
          className={cn(
            "px-4 text-xs font-semibold uppercase text-gray-400",
            !isOpen && "text-center"
          )}
        >
          {isOpen ? "General" : "G"}
        </h2>
        <NavLinks />
      </nav>

      {/* Tools */}
      <div className="mt-auto">
        <h2
          className={cn(
            "px-4 text-xs font-semibold uppercase text-gray-400",
            !isOpen && "text-center"
          )}
        >
          {isOpen ? "Tools" : "T"}
        </h2>
        {/* Add links for Account, Settings, Help */}
        <div
          className={cn(
            "flex items-center justify-between p-4",
            !isOpen && "justify-center"
          )}
        >
          <Label htmlFor="dark-mode" className={cn(!isOpen && "hidden")}>
            Dark Mode
          </Label>
          <Switch id="dark-mode" />
        </div>
      </div>

      {/* User Profile */}
      <div
        className={cn(
          "flex items-center gap-3 border-t pt-4 dark:border-gray-800",
          !isOpen && "justify-center"
        )}
      >
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>GH</AvatarFallback>
        </Avatar>
        <div className={cn(isOpen ? "block" : "hidden")}>
          <p className="font-semibold">Guy Hawkins</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Admin</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
