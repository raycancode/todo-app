"use client";

import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";

export function AppHeader() {
  return (
    <header className="fixed top-0 right-0 left-(--app-sidebar-width) z-10 flex h-[48px] items-center justify-end gap-[10px] bg-white px-6">
      <Avatar>
        <AvatarImage
          src="https://github.com/shadcn.png"
          alt="@shadcn"
          className="grayscale"
        />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </header>
  );
}
