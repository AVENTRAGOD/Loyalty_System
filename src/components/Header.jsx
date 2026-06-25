import { useState, useEffect } from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <header className="header">
      <div className="search-container">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          placeholder="Search members, transactions..." 
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="header-action-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="header-action-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

      </div>
    </header>
  );
};

export default Header;
