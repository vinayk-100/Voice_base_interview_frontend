import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Mic,
  MessageSquare,
  Settings,
  Bot
} from "lucide-react";

function Sidebar() {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "View",
      path: "/view",
      icon: FileText
    },
    {
      name: "Voice Assistant",
      path: "/voice",
      icon: Mic
    },
    {
      name: "Chat",
      path: "/chat",
      icon: MessageSquare
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-brand">

        <div className="brand-icon">
          <Bot size={25} />
        </div>

        <div>
          <h5>Voice RAG</h5>
          <small>AI Knowledge System</small>
        </div>

      </div>

      <div className="sidebar-menu">

        <p className="menu-heading">WORKSPACE</p>

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >

              <Icon size={19} />

              <span>{item.name}</span>

            </NavLink>

          );

        })}

      </div>

      <div className="sidebar-bottom">

        <div className="sidebar-help">
          <Bot size={22} />

          <div>
            <strong>AI Assistant</strong>
            <small>Ready to help you</small>
          </div>
        </div>

        <p>© 2027 Voice RAG</p>

      </div>

    </aside>
  );
}

export default Sidebar;