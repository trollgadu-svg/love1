"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function FooterRoute({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname.startsWith("/create-surprise-page/examples/") ? null : children;
}
