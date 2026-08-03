import { Link, useLocation } from "react-router-dom";
import { SidebarGroup, SidebarGroupLabel } from "../ui/sidebar";
import type React from "react";
import { COLORS, useAppearanceStore } from "@/stores/appearanceStore";

function SideBarItem({
  Icon,
  title,
  path,
}: {
  Icon: React.ElementType;
  title: string;
  path: string;
}) {
  const location = useLocation();
  const color = useAppearanceStore((s) => s.color);
  const accent = COLORS.find((c) => c.id === color)?.hex ?? COLORS[0].hex;
  const active = location.pathname === path;

  return (
    <SidebarGroup>
      <Link
        to={path}
        className="rounded-lg transition-colors"
        style={active ? { backgroundColor: `${accent}1A` } : undefined}
      >
        <SidebarGroupLabel className="flex gap-2">
          <Icon style={active ? { color: accent } : undefined} />
          <span style={active ? { color: accent } : undefined}>{title}</span>
        </SidebarGroupLabel>
      </Link>
    </SidebarGroup>
  );
}

export default SideBarItem;
