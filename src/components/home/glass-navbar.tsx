"use client";

import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Chai0Logo } from "@/components/brand/chai0-logo";

export function GlassNavbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4 sm:top-6">
      <nav className="pointer-events-auto flex h-16 w-full max-w-4xl items-center justify-between rounded-2xl border border-border/60 bg-background/75 px-5 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.3)] backdrop-blur-2xl transition-all duration-300 sm:px-6">
        <Link
          href="/"
          className="flex items-center rounded-xl transition-opacity duration-200 hover:opacity-80"
        >
          <Chai0Logo className="gap-3" />
        </Link>

        <UserButton />
      </nav>
    </header>
  );
}
