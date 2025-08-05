import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { 
  Smartphone, 
  Settings, 
  Video, 
  BookOpen, 
  Users, 
  Clock,
  Shield,
  Heart
} from 'lucide-react';

function HomePage() {
  const { user } = useUser();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Your Personal Technology Concierge</h1>
          <p>
            Making senior-friendly tech a breeze with step-by-step guidance, 
            video support, and simplified tutorials designed just for you.
          </p>
          {user ? (
            <Link to="/dashboard" className="btn btn-primary hero-btn">
              🏠 Go to My Dashboard
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/video-support" className="btn btn-secondary hero-btn">
                🆘 Get Help Now
              </Link>
              <Link to="/guides" className="btn btn-outline hero-btn">
                📚 Browse Free Guides
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Core Features */}
      <section className="features">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Everything You Need to Master Technology
          </h2>
          
          <div className="card-grid">
            <div className="feature-card primary-feature">
              <div className="feature-icon">
                <Video />
              </div>
              <h3>🎥 Get Live Help</h3>
              <p>
                Talk face-to-face with our friendly tech experts who specialize in helping seniors. 
                We'll solve your problem together, step by step.
              </p>
              <Link to="/video-support" className="btn btn-secondary feature-btn">
                Start Video Call
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen />
              </div>
              <h3>📚 Easy Guides</h3>
              <p>
                Simple tutorials with large pictures and clear instructions. 
                Learn at your own pace with guides made just for you.
              </p>
              <Link to="/guides" className="btn btn-outline feature-btn">
                Browse Guides
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Smartphone />
              </div>
              <h3>📱 Device Help</h3>
              <p>
                Get help setting up your phone, tablet, or computer. 
                We make technology simple and easy to use.
              </p>
              <Link to="/device-setup" className="btn btn-outline feature-btn">
                Get Device Help
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ backgroundColor: '#f8fafc', padding: '5rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Why TechBuddy is Perfect for You
          </h2>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Heart size={64} />
              </div>
              <h3>👥 Patient & Kind</h3>
              <p>
                Our experts understand that learning technology takes time. 
                We're patient, kind, and never make you feel rushed.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Shield size={64} />
              </div>
              <h3>🔒 Safe & Private</h3>
              <p>
                Your information is completely safe with us. 
                We never share your data and all calls are secure.
              </p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <Clock size={64} />
              </div>
              <h3>⏰ Always Available</h3>
              <p>
                Get help whenever you need it. Our guides are available 24/7, 
                and video support is just a click away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            What Our Users Say
          </h2>
          
          <div className="card-grid">
            <div className="card">
              <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                "TechBuddy helped me set up my new iPad in just 30 minutes. 
                The video support was like having my grandson right there with me!"
              </p>
              <div style={{ fontWeight: 'bold' }}>- Margaret, 72</div>
            </div>

            <div className="card">
              <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                "I finally understand how to use my smartphone thanks to the 
                step-by-step guides. Everything is so clearly explained."
              </p>
              <div style={{ fontWeight: 'bold' }}>- Robert, 68</div>
            </div>

            <div className="card">
              <p style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                "As a daughter helping my mom with technology, TechBuddy gives 
                me peace of mind knowing she has professional help available."
              </p>
              <div style={{ fontWeight: 'bold' }}>- Sarah (daughter of user)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2 style={{ marginBottom: '1.5rem', color: 'white' }}>Ready to Get Help?</h2>
          <p style={{ fontSize: '1.3rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', color: 'white' }}>
            Don't struggle with technology alone. Our friendly experts are here to help you every step of the way.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/video-support" className="btn btn-secondary hero-btn">
              🆘 Get Help Now
            </Link>
            <Link to="/pricing" className="btn btn-outline hero-btn" style={{ backgroundColor: 'white', color: '#1e40af' }}>
              💳 View Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
