import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../context/UserContext';
import LoginModal from './LoginModal';
import { Smartphone, Menu, X } from 'lucide-react';

function Header() {
  const { user, logout } = useUser();
  const location = useLocation();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <Smartphone size={32} style={{ marginRight: '0.5rem', display: 'inline' }} />
              TechBuddy
            </Link>
            
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
              <Link 
                to="/video-support"
                className={`nav-link get-help-btn ${isActive('/video-support') ? 'active' : ''}`}
              >
                🆘 Get Help Now
              </Link>
              <Link 
                to="/guides"
                className={`nav-link ${isActive('/guides') ? 'active' : ''}`}
              >
                📚 Guides
              </Link>
              
              {user ? (
                <>
                  <Link 
                    to="/dashboard"
                    className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                  >
                    🏠 Dashboard
                  </Link>
                  <button 
                    onClick={logout}
                    className="btn btn-outline nav-btn"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/pricing"
                    className={`nav-link ${isActive('/pricing') ? 'active' : ''}`}
                  >
                    💳 Plans
                  </Link>
                  <button 
                    onClick={() => setShowLoginModal(true)}
                    className="btn btn-primary nav-btn"
                  >
                    Sign In
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
          
          .nav {
            position: fixed;
            top: 100px;
            left: 0;
            right: 0;
            background-color: #1e40af;
            flex-direction: column;
            padding: 2rem;
            display: none;
            box-shadow: 0 8px 32px rgba(0,0,0,0.2);
            border-top: 4px solid #1d4ed8;
            z-index: 1000;
          }
          
          .nav.mobile-open {
            display: flex;
          }
          
          .nav-link, .nav-btn {
            margin-bottom: 1.5rem;
            width: 100%;
            justify-content: center;
            font-size: 1.3rem;
            padding: 16px 24px;
            min-height: 56px;
          }
          
          .nav-btn {
            margin-left: 0;
          }
        }
      `}</style>
    </>
  );
}

export default Header;
