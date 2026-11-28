import React from "react";
import {
  Atom,
  Beaker,
  Building2,
  Compass,
  Cpu,
  Droplets,
  Factory,
  Flame,
  FlaskConical,
  Hammer,
  Layers,
  PackageCheck,
  PaintBucket,
  Pickaxe,
  Pill,
  ScrollText,
  Sparkles,
  Sprout,
  Wrench,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Atom,
  Beaker,
  Building2,
  Compass,
  Cpu,
  Droplets,
  Factory,
  Flame,
  FlaskConical,
  Hammer,
  Layers,
  PackageCheck,
  PaintBucket,
  Pickaxe,
  Pill,
  ScrollText,
  Sparkles,
  Sprout,
  Wrench,
  Zap,
};

export function IconMapper({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Component = ICON_MAP[name] ?? Factory;
  return <Component className={className} />;
}
