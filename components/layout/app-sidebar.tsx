"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { useRouter } from "next/navigation";

type MenuItem = {
  name: string;
  icon: string;
  href: string;
};

const MENU: MenuItem[] = [
  {
    name: "Dashboard",
    icon: "/icon/dashboard-square-01.svg",
    href: "#",
  },
  {
    name: "Files",
    icon: "/icon/file-02.svg",
    href: "#",
  },
  {
    name: "Messages",
    icon: "/icon/bubble-chat.svg",
    href: "#",
  },
  {
    name: "Users",
    icon: "/icon/user-multiple.svg",
    href: "#",
  },
  {
    name: "Settings",
    icon: "/icon/setting-01.svg",
    href: "#",
  },
];

export function AppSidebar() {
  const router = useRouter();

  return (
    <Sidebar collapsible="none" className="bg-white h-full">
      <SidebarContent className="flex h-fit flex-col items-center justify-between py-4 px-4">
        <div className="flex flex-col items-center gap-[14px]">
          <div className="flex items-center justify-center w-[52px] h-[52px]">
            <span className="flex items-center justify-center w-[40px] h-[40px] text-[20px] bg-[#2CBA7A] rounded-[8px] font-sans font-medium leading-[40px] text-center text-[#02532F]">
              C
            </span>
          </div>

          <SidebarMenu className="items-center gap-[14px]">
            {MENU.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    type="button"
                    onClick={() => router.push(item.href)}
                    className="w-13 h-13 justify-center p-0 cursor-pointer"
                    tooltip={item.name}
                    title={item.name}
                  >
                    <img src={Icon} alt={item.name} className="w-6 h-6" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </div>

        <div className="flex flex-col items-center gap-[14px]">
          <div className="flex items-center justify-center w-[52px] h-[52px]">
            <img src="/icon/help-circle.svg" alt="Help" className="w-6 h-6" />
          </div>
          <div className="flex items-center justify-center w-[52px] h-[52px]">
            <img src="/icon/logout-03.svg" alt="Log Out" className="w-6 h-6" />
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
