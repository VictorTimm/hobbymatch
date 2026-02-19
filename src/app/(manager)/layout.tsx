import type { ReactNode } from "react";
import { ManagerSidebar } from "@/components/manager/ManagerSidebar";
import { ManagerTopbar } from "@/components/manager/ManagerTopbar";

export default function ManagerEnvironmentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <ManagerSidebar />
      <div className="flex flex-1 flex-col overflow-hidden lg:pl-64">
        <ManagerTopbar />
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-4 lg:p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
