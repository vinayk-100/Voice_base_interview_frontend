import { Bell, CircleUserRound, Activity } from "lucide-react";

function Navbar() {
  return (
    <nav className="top-navbar">

      <div className="navbar-left">
        <span className="mobile-brand">Voice RAG</span>
      </div>

      <div className="navbar-right">

        <div className="system-status">
          <Activity size={16} />
          <span>System Online</span>
        </div>

        <button className="nav-icon-btn" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="user-profile">
          <div className="user-avatar">
            <CircleUserRound size={23} />
          </div>

          <div className="user-info">
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;