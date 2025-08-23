"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  ShoppingCart,
  Users,
  FileText,
  BarChart2,
  BookCopy,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/lib/store/sidebarStore";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "../../ui/button";

const links = [
  { name: "Dashboard", href: "/", icon: Home },
  {
    name: "Products",
    icon: ShoppingCart,
    href: "/products",
  },
  {
    name: "Categories",
    icon: BookCopy,
    href: "/categories",
  },
  // { name: "Transactions", href: "/transactions", icon: FileText },
  // { name: "Customers", href: "/customers", icon: Users },
  // { name: "Sales Report", href: "/sales-report", icon: BarChart2 },
];

export default function NavLinks() {
  const pathname = usePathname();
  const { isOpen } = useSidebarStore();

  return (
    <TooltipProvider>
      <div
        className={cn(
          "flex flex-col gap-2",
          !isOpen && "items-center justify-center",
          {
            hidden: !isOpen,
          }
        )}
      >
        {links.map((link) => {
          const LinkIcon = link.icon;
          // if (link?.subLinks  && isOpen) {
          //   return (
          //     <Accordion type="single" collapsible key={link.name}>
          //       <AccordionItem value={link.name} className="border-b-0">
          //         <AccordionTrigger
          //           className={cn(
          //             "hover:no-underline hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-4 py-2"
          //           )}
          //         >
          //           <div className="flex items-center gap-3">
          //             <LinkIcon className="h-5 w-5" />
          //             <span className={cn(!isOpen && "hidden")}>
          //               {link.name}
          //             </span>
          //           </div>
          //         </AccordionTrigger>
          //         <AccordionContent className="pl-8">
          //           {link.subLinks.map((subLink) => (
          //             <Link
          //               key={subLink.name}
          //               href={subLink.href}
          //               className={cn(
          //                 "block rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800",
          //                 {
          //                   "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400":
          //                     pathname === subLink.href,
          //                 }
          //               )}
          //             >
          //               {subLink.name}
          //             </Link>
          //           ))}
          //         </AccordionContent>
          //       </AccordionItem>
          //     </Accordion>
          //   );
          // }
          return (
            <Tooltip key={link.name}>
              <TooltipTrigger asChild>
                <Button
                  asChild
                  variant={pathname === link.href ? "secondary" : "ghost"}
                  className={cn("w-full", !isOpen && "w-auto")}
                >
                  <Link
                    href={link.href ?? ""}
                    className={cn(
                      "flex items-center ",
                      isOpen ? "gap-3 justify-start" : "justify-center",
                      {
                        "text-white": pathname === link.href,
                      }
                    )}
                  >
                    <LinkIcon className="h-5 w-5" />
                    <span className={cn(!isOpen && "hidden")}>{link.name}</span>
                  </Link>
                </Button>
              </TooltipTrigger>
              {!isOpen && (
                <TooltipContent side="right">
                  <p>{link.name}</p>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
