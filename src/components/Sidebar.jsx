import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  const navItems = [
    { to: '/add', icon: assets.add_icon, label: 'Add Items' },
    { to: '/list', icon: assets.order_icon, label: 'List Items' },
    { to: '/orders', icon: assets.order_icon, label: 'Orders' },
  ];

  return (
    <aside className="w-[18%] min-h-screen bg-white border-r border-gray-200 shadow-sm px-4 py-6">
      <nav className="flex flex-col gap-2">
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-md transition-colors 
               ${isActive ? 'bg-blue-100 text-blue-600 font-medium' : 'hover:bg-gray-100 text-gray-700'}`
            }
          >
            <img src={icon} alt={label} className="w-5 h-5" />
            <span className="hidden md:inline text-sm">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
