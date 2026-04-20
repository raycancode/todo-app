"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  LayoutGrid,
  Users,
  File,
  Settings,
  MessageCircleMore,
  CircleQuestionMark,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";

type MenuItem = {
  name: string;
  icon: LucideIcon;
  href: string;
};

const MENU: MenuItem[] = [
  {
    name: "Dashboard",
    icon: LayoutGrid,
    href: "#",
  },
  {
    name: "Files",
    icon: File,
    href: "#",
  },
  {
    name: "Messages",
    icon: MessageCircleMore,
    href: "#",
  },
  {
    name: "Users",
    icon: Users,
    href: "#",
  },
  {
    name: "Settings",
    icon: Settings,
    href: "#",
  },
];

export function AppSidebar() {
  const router = useRouter();

  return (
    <Sidebar
      collapsible="none"
      className="bg-white h-full border-r border-[#E5E7EB]"
    >
      <SidebarContent className="flex h-full flex-col items-center justify-between py-4 px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center justify-center w-[40px] h-[40px] bg-[#2CBA7A] rounded-[8px] font-sans font-medium leading-[40px] text-center text-[#02532F]">
            <span>C</span>
          </div>

          <SidebarMenu className="items-center gap-2">
            {MENU.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    type="button"
                    onClick={() => router.push(item.href)}
                    className="h-[52px] w-[52px] justify-center p-0 cursor-pointer [&>svg]:!size-6"
                    tooltip={item.name}
                    title={item.name}
                  >
                    <Icon className="h-[24px] w-[24px]" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center justify-center w-[52px] h-[52px]">
            <CircleQuestionMark className="h-6 w-6" />
          </div>
          <div className="flex items-center justify-center w-[52px] h-[52px]">
            <LogOut className="h-6 w-6" />
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
