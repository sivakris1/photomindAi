import React from 'react';
import { Sparkles, Plus, LogOut } from 'lucide-react';

const NavBar = ({ onOpenUpload, user, onLogout }) => {
  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="logo-icon">
          <Sparkles size={22} className="sparkle-anim" />
        </div>
        <div>
          <h1>PhotoMind AI</h1>
          <p className="subtitle">Semantic Image Search Engine</p>
        </div>
      </div>

      <div className="nav-actions">
        {user && <span className="user-greeting">Hi, {user.name}</span>}
        <button className="btn-primary" onClick={onOpenUpload}>
          <Plus size={18} />
          <span>Upload Photo</span>
        </button>
        <button className="btn-secondary" onClick={onLogout} title="Logout">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default NavBar;