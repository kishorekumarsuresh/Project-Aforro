import { NavLink } from 'react-router-dom';
import {
  MdDashboard,
  MdLeaderboard,
  MdShoppingCart,
  MdInventory,
  MdBarChart,
  MdEmail,
  MdSettings,
  MdLogout,
  MdPhone,
} from 'react-icons/md';
import './Sidebar.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: MdDashboard, path: '/dashboard' },
  { id: 'leaderboard', label: 'Leaderboard', icon: MdLeaderboard, path: '/leaderboard' },
  { id: 'order', label: 'Order', icon: MdShoppingCart, path: '/order' },
  { id: 'products', label: 'Products', icon: MdInventory, path: '/products' },
  { id: 'sales-report', label: 'Sales Report', icon: MdBarChart, path: '/sales-report' },
  { id: 'messages', label: 'Messages', icon: MdEmail, path: '/messages' },
  { id: 'settings', label: 'Settings', icon: MdSettings, path: '/settings' },
];

export default function Sidebar({ onSignOut }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">D</div>
        <span>Dabang</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">
              <item.icon />
            </span>
            {item.label}
          </NavLink>
        ))}
        <a
          className="sidebar-nav-item"
          onClick={onSignOut}
        >
          <span className="nav-icon">
            <MdLogout />
          </span>
          Sign Out
        </a>
      </nav>

      <div className="sidebar-pro-card">
        <div className="pro-icon">
          <MdPhone />
        </div>
        <h4>Dabang Pro</h4>
        <p>Get access to all features on returndoo</p>
        <button>Get Pro</button>
      </div>
    </aside>
  );
}
