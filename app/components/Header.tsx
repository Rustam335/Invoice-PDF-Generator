"use client";

import { useTheme } from "../hooks/useTheme";
import { DocumentIcon, MoonIcon, SunIcon } from "./icons";

export default function Header() {
  const { theme, toggle, mounted } = useTheme();

  return (
    <header className="reveal reveal-1 sticky top-0 z-30 border-b rule bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-on-primary">
            <DocumentIcon className="h-[18px] w-[18px]" />
          </span>
          <span className="text-base font-700 tracking-tight text-foreground">
            Invoice Generator
          </span>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label="Toggle dark mode"
          className="btn-ghost flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg"
        >
          {mounted && theme === "dark" ? (
            <SunIcon className="h-[17px] w-[17px]" />
          ) : (
            <MoonIcon className="h-[17px] w-[17px]" />
          )}
        </button>
      </div>
    </header>
  );
}
