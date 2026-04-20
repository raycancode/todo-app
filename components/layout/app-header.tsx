"use client";

import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";

export function AppHeader() {
  return (
    <header className="flex items-center justify-end w-full h-[48px] px-6 gap-[10px]">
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
