import { Link, useLocation } from "react-router-dom";
import { SidebarGroup, SidebarGroupLabel } from "../ui/sidebar";
import type React from "react";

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

  return (
    <SidebarGroup>
      <Link
        to={path}
        className={location.pathname === path ? "bg-purple-100" : ""}
      >
        <SidebarGroupLabel className="flex gap-2">
          <Icon
            className={location.pathname === path ? "text-purple-600" : ""}
          />
          <span className={location.pathname === path ? "text-purple-600" : ""}>
            {title}
          </span>
        </SidebarGroupLabel>
      </Link>
    </SidebarGroup>
  );
}

export default SideBarItem;
