"use client";

import Header from "@/components/views/dashboard/Header";
import Sidebar from "@/components/views/dashboard/Sidebar";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  const pageHeader = pathName == "/" ? "Dashboard" : pathName.split("/").pop();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div
        className={cn(
          "relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden transition-all duration-300 ease-in-out"
        )}
      >
        <Header />
        <main className="flex-1">
          <div className="h-full mx-auto max-w-screen-2xl p-4 lg:p-8 flex flex-col gap-[22px]">
            <h2 className="page-header">
              {pageHeader &&
                pageHeader.charAt(0).toUpperCase() + pageHeader.slice(1)}
            </h2>
            <div className="w-full h-full flex-1">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
