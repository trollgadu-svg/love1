"use client";

import * as LucideIcons from "lucide-react";
import type { FC } from "react";

const IconMap = LucideIcons as unknown as Record<string, FC<{ className?: string }>>;

export function DynIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const Icon = IconMap[name] || IconMap.Heart;
  return <Icon className={className} />;
}
