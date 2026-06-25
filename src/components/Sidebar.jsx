import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Gift, 
  CreditCard, 
  Megaphone, 
  Award, 
  LineChart, 
  Settings 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Members', path: '/members', icon: <Users size={20} /> },
    { name: 'Rewards', path: '/rewards', icon: <Gift size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <CreditCard size={20} /> },
    { name: 'Promotions', path: '/promotions', icon: <Megaphone size={20} /> },
    { name: 'Membership Tiers', path: '/tiers', icon: <Award size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <LineChart size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Award size={24} color="white" />
        </div>
        <span className="logo-text">LoyaltyHub</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.name} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=f1f5f9&color=0f172a" alt="Admin User" />
          </div>
          <div className="user-info">
            <span className="user-name">Admin User</span>
            <span className="user-email">admin@company.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
