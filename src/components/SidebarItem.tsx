import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
interface SidebarItemProps {
  label: string;
  icon: ReactNode;
  to?: string;
}

export default function SidebarItem({ label, icon, to }: SidebarItemProps) {
  const content = (
    <>
      <span className="sidebar-item__icon">{icon}</span>
      <span>{label}</span>
    </>
  );

  if (!to)
     {return <div className="sidebar-item">{content}</div>;}

  return (
    <NavLink to={to} className={({ isActive }) => `sidebar-item ${isActive ? 'is-active' : ''}`}>
      {content}
    </NavLink>
  );
}