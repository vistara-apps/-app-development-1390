import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Check, 
  Star, 
  Video, 
  Phone, 
  BookOpen,
  Users,
  Clock,
  Shield
} from 'lucide-react';

function Pricing() {
  const { user, updateSubscription } = useUser();
  const { createSubscriptionSession, createOneTimeSession } = usePaymentContext();
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleSubscribe = async () => {
    if (!user) {
      alert('Please sign in first to subscribe');
      return;
    }

    setLoading(true);
    try {
      await createSubscriptionSession();
      updateSubscription({
        type: 'monthly',
        status: 'active',
        started_at: new Date().toISOString(),
        amount: 29
      });
      alert('Subscription activated! You now have unlimited support access.');
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Subscription failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOneTimePayment = async () => {
    setLoading(true);
    try {
      await createOneTimeSession();
      alert('Payment successful! You can now request a support session.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { 
      icon: Video, 
      title: 'Unlimited Video Support', 
      description: 'Live video calls with patient tech experts'
    },
    { 
      icon: Phone, 
      title: 'Device Setup Assistance', 
      description: 'Step-by-step guidance for new devices'
    },
    { 
      icon: BookOpen, 
      title: 'Access to All Guides', 
      description: 'Complete library of easy-to-follow tutorials'
    },
    { 
      icon: Users, 
      title: 'Family Account Sharing', 
      description: 'Let family members help manage your support'
    },
    { 
      icon: Clock, 
      title: 'Priority Scheduling', 
      description: 'Get support when you need it most'
    },
    { 
      icon: Shield, 
      title: 'Security & Privacy', 
      description: 'Your data is always safe and secure'
    }
  ];

  const testimonials = [
    {
      name: 'Margaret Johnson, 74',
      text: 'The monthly subscription was the best decision I made. Now I can call for help anytime!',
      rating: 5
    },
    {
      name: 'Robert Chen, 69',
      text: 'Much more affordable than hiring someone locally, and they\'re available whenever I need them.',
      rating: 5
    },
    {
      name: 'Dorothy Williams, 81',
      text: 'My daughter got me the subscription and I use it weekly. So helpful and patient!',
      rating: 5
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Simple, Affordable Tech Support</h1>
          <p>
            Choose the plan that works best for you. Cancel anytime, no hidden fees, 
            and always speak with real people who understand.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Choose Your Support Plan
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {/* One-Time Support */}
            <div className="pricing-card">
              <h3>One-Time Support</h3>
              <div className="price">
                $49
                <span className="price-period">per session</span>
              </div>
              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                margin: '2rem 0',
                textAlign: 'left'
              }}>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  One video support session
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Screen sharing and guidance
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Follow-up email summary
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Access to free guides
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  No commitment
                </li>
              </ul>
              <button
                className="btn btn-outline"
                onClick={handleOneTimePayment}
                disabled={loading}
                style={{ width: '100%' }}
              >
                {loading ? 'Processing...' : 'Pay for One Session'}
              </button>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                Perfect for occasional help
              </p>
            </div>

            {/* Monthly Subscription */}
            <div className="pricing-card recommended">
              <div style={{
                background: '#28a745',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                display: 'inline-block',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                marginBottom: '1rem'
              }}>
                Best Value
              </div>
              <h3>Monthly Subscription</h3>
              <div className="price">
                $29
                <span className="price-period">per month</span>
              </div>
              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                margin: '2rem 0',
                textAlign: 'left'
              }}>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  <strong>Unlimited video sessions</strong>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Priority support scheduling
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Device setup assistance
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  App configuration help
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Family account sharing
                </li>
                <li style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Check size={20} style={{ color: '#28a745', marginRight: '0.5rem' }} />
                  Cancel anytime
                </li>
              </ul>
              <button
                className="btn btn-primary"
                onClick={handleSubscribe}
                disabled={loading}
                style={{ width: '100%' }}
              >
                {loading ? 'Processing...' : 'Start Monthly Plan'}
              </button>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                <strong>Save $20+ per session!</strong>
              </p>
            </div>
          </div>

          {/* Value Proposition */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <p style={{ fontSize: '1.1rem', color: '#666' }}>
              💳 Secure crypto payments • 🔒 No hidden fees • ⚡ Instant access
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            What You Get With TechBuddy
          </h2>
          
          <div className="card-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="card" style={{ textAlign: 'center' }}>
                  <IconComponent size={48} style={{ color: '#007bff', marginBottom: '1rem' }} />
                  <h3>{feature.title}</h3>
                  <p style={{ color: '#666' }}>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ backgroundColor: '#f8f9fa', padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            What Our Users Say
          </h2>
          
          <div className="card-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div style={{ display: 'flex', marginBottom: '1rem' }}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} style={{ color: '#ffc107', fill: '#ffc107' }} />
                  ))}
                </div>
                <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                  "{testimonial.text}"
                </p>
                <div style={{ fontWeight: 'bold', color: '#666' }}>
                  - {testimonial.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Frequently Asked Questions
          </h2>
          
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card">
              <h3>How does the video support work?</h3>
              <p>
                You'll connect with one of our tech experts through a secure video call. 
                They can see your screen and guide you through solving any tech problem step-by-step.
              </p>
            </div>
            
            <div className="card">
              <h3>Can I cancel my subscription anytime?</h3>
              <p>
                Yes! You can cancel your monthly subscription at any time. 
                You'll continue to have access until the end of your current billing period.
              </p>
            </div>
            
            <div className="card">
              <h3>What if I need help outside business hours?</h3>
              <p>
                While live support is available during business hours, you have 24/7 access 
                to our comprehensive guide library. You can also schedule sessions for the next available time.
              </p>
            </div>
            
            <div className="card">
              <h3>Is my information secure?</h3>
              <p>
                Absolutely. We use bank-level encryption for all video calls and never store 
                sensitive information. Your privacy and security are our top priorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '4rem 0', 
        textAlign: 'center' 
      }}>
        <div className="container">
          <h2 style={{ marginBottom: '1rem' }}>Ready to Make Technology Easy?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Join thousands of seniors who've made technology their friend, not their frustration.
          </p>
          {user ? (
            <a href="/dashboard" className="btn btn-secondary">
              Go to Dashboard
            </a>
          ) : (
            <a href="/" className="btn btn-secondary">
              Get Started Today
            </a>
          )}
        </div>
      </section>
    </div>
  );
}

export default Pricing;