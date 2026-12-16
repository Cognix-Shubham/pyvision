import {
  Award,
  Box,
  Bug,
  Flame,
  Layers,
  Lightbulb,
  Repeat,
  Sparkles,
  Terminal,
  Trophy,
  Type,
  Zap,
} from "lucide-react";
import type { BadgeCatalogItem } from "@/lib/progress";

export function BadgeIcon({
  iconName,
  className = "h-5 w-5",
}: {
  iconName: BadgeCatalogItem["iconName"];
  className?: string;
}) {
  switch (iconName) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "box":
      return <Box className={className} aria-hidden="true" />;
    case "lightbulb":
      return <Lightbulb className={className} aria-hidden="true" />;
    case "bug":
      return <Bug className={className} aria-hidden="true" />;
    case "type":
      return <Type className={className} aria-hidden="true" />;
    case "repeat":
      return <Repeat className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "flame":
      return <Flame className={className} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "trophy":
      return <Trophy className={className} aria-hidden="true" />;
    case "award":
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}
