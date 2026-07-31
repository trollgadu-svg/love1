import type { LucideIcon } from "./types";
import { ICONS } from "./icons";

export const I = (name: string): LucideIcon => ICONS[name] || ICONS.Heart;