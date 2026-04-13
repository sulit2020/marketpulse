import { Icon } from "@iconify/react";
import { NavLink } from "react-router-dom";
const Sidebar = () => {
  const sideBarList = [
    {
      icon: "lucide:layout-dashboard",
      label: "Dashboard",
      url: "/",
    },
    {
      icon: "lucide:shopping-cart",
      label: "Orders",
    },
    {
      icon: "lucide:package",
      label: "Products",
    },
    {
      icon: "lucide:users",
      label: "Customers",
    },
    {
      icon: "lucide:bar-chart-2",
      label: "Analytics",
    },
    {
      icon: "lucide:settings",
      label: "Settings",
    },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-wrapper">
          <div className="flex items-center justify-center w-6 h-6">
            <Icon className="text-[24px] primary" icon="lucide:activity" />
          </div>
          <span>MarketPulse</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {sideBarList.map((list) => {
          const targetUrl = list.url || `/${list.label.toLowerCase()}`;
          return (
            <NavLink
              to={targetUrl}
              key={list.label}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <div className="flex items-center justify-center w-5 h-5">
                <Icon icon={list.icon} className="text-[20px] text-inherit" />
              </div>
              {list.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile" data-media-type="banani-button">
          <img
            src="https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F25-35%2FEuropean%2F1"
            alt="User Avatar"
            className="avatar"
          />
          <div className="user-info">
            <span className="user-name">Sarah Jenkins</span>
            <span className="user-role">Store Manager</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
