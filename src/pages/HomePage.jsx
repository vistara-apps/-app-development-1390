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
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/pricing" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/guides" className="btn btn-outline">
                View Free Guides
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
            <div className="feature-card">
              <div className="feature-icon">
                <Smartphone />
              </div>
              <h3>Guided Device Setup</h3>
              <p>
                Step-by-step walkthroughs for setting up new smartphones, tablets, 
                and computers, tailored specifically for senior users.
              </p>
              <Link to="/device-setup" className="btn btn-outline">
                Start Setup
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Settings />
              </div>
              <h3>App Configuration</h3>
              <p>
                Customize apps and settings for easier senior-friendly use, 
                including larger text, simplified menus, and accessibility features.
              </p>
              <Link to="/app-configuration" className="btn btn-outline">
                Configure Apps
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Video />
              </div>
              <h3>Video Troubleshooting</h3>
              <p>
                Live video calls with tech experts to walk through problems 
                and provide real-time support and guidance.
              </p>
              <Link to="/video-support" className="btn btn-outline">
                Get Video Help
              </Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen />
              </div>
              <h3>Simplified Guides</h3>
              <p>
                Easy-to-follow tutorials with large text, clear visuals, 
                and step-by-step instructions for common tech issues.
              </p>
              <Link to="/guides" className="btn btn-outline">
                Browse Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ backgroundColor: '#f8f9fa', padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Why Seniors and Families Choose TechBuddy
          </h2>
          
          <div className="card-grid">
            <div className="card">
              <Users size={48} style={{ color: '#007bff', marginBottom: '1rem' }} />
              <h3>Senior-Focused Design</h3>
              <p>
                Every feature is designed with seniors in mind - large buttons, 
                clear text, and intuitive navigation make technology accessible.
              </p>
            </div>

            <div className="card">
              <Clock size={48} style={{ color: '#28a745', marginBottom: '1rem' }} />
              <h3>Available When You Need It</h3>
              <p>
                Get help when you need it most with 24/7 access to guides and 
                priority video support scheduling.
              </p>
            </div>

            <div className="card">
              <Shield size={48} style={{ color: '#ffc107', marginBottom: '1rem' }} />
              <h3>Safe & Secure</h3>
              <p>
                Your privacy and security are our top priorities. All sessions 
                are encrypted and your data is never shared.
              </p>
            </div>

            <div className="card">
              <Heart size={48} style={{ color: '#dc3545', marginBottom: '1rem' }} />
              <h3>Patient & Understanding</h3>
              <p>
                Our support team specializes in helping seniors and understands 
                the unique challenges of learning new technology.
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
      <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ marginBottom: '1rem' }}>Ready to Make Technology Easy?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Join thousands of seniors who have made technology a friend, not a frustration.
          </p>
          <Link to="/pricing" className="btn btn-secondary">
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;