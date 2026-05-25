import React from 'react';
import '../Css/Header.css';

const Header = () => {
  return (
    <header className="main-header">
      <div className="logo">Toheeb Bank Of Africa</div>
      <div className="user-profile">
        <span className="username">John Doe</span>
        <button className="logout-btn">Logout</button>
      </div>
    </header>
  );
};

export default Header;