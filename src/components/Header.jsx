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
                to="/device-setup" 
                className={isActive('/device-setup') ? 'active' : ''}
              >
                Device Setup
              </Link>
              <Link 
                to="/app-configuration"
                className={isActive('/app-configuration') ? 'active' : ''}
              >
                App Config
              </Link>
              <Link 
                to="/video-support"
                className={isActive('/video-support') ? 'active' : ''}
              >
                Video Support
              </Link>
              <Link 
                to="/guides"
                className={isActive('/guides') ? 'active' : ''}
              >
                Guides
              </Link>
              <Link 
                to="/pricing"
                className={isActive('/pricing') ? 'active' : ''}
              >
                Pricing
              </Link>
              
              {user ? (
                <>
                  <Link 
                    to="/dashboard"
                    className={isActive('/dashboard') ? 'active' : ''}
                  >
                    Dashboard
                  </Link>
                  <ConnectButton />
                  <button 
                    onClick={logout}
                    className="btn btn-outline"
                    style={{ marginLeft: '1rem' }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <ConnectButton />
                  <button 
                    onClick={() => setShowLoginModal(true)}
                    className="btn btn-primary"
                    style={{ marginLeft: '1rem' }}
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
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            flex-direction: column;
            padding: 2rem;
            display: none;
          }
          
          .nav.mobile-open {
            display: flex;
          }
          
          .nav a, .nav button {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </>
  );
}

export default Header;