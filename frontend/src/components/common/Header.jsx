// src/components/common/Header.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const Header = ({ userName, userRole, onLogout, onMenuToggle }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left - Menu Toggle */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
        >
          <span className="text-2xl">☰</span>
        </button>

        {/* Center - Empty */}
        <div />

        {/* Right - User Info & Logout */}
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-gray-900">{userName}</p>
            <p className="text-sm text-gray-600">{userRole}</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <span className="text-xl">🔔</span>
            </button>

            <button
              onClick={() => navigate('/profile')}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <span className="text-xl">👤</span>
            </button>

            <Button variant="outline" size="sm" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
