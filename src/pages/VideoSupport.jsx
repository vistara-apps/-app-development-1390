import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { useSupport } from '../context/SupportContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Video, 
  Calendar, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Phone,
  MessageSquare
} from 'lucide-react';

function VideoSupport() {
  const { user, subscription } = useUser();
  const { supportSessions, activeSession, loading, createSupportSession, startVideoSession, endSession } = useSupport();
  const { createOneTimeSession, createSubscriptionSession } = usePaymentContext();
  const [showNewSessionForm, setShowNewSessionForm] = useState(false);
  const [paymentRequired, setPaymentRequired] = useState(false);
  const [sessionType, setSessionType] = useState('');
  const [newSession, setNewSession] = useState({
    type: 'video',
    issue_description: '',
    preferred_time: ''
  });

  const handleCreateSession = async (e) => {
    e.preventDefault();
    
    if (!subscription && !paymentRequired) {
      setPaymentRequired(true);
      setSessionType('one-time');
      return;
    }

    try {
      await createSupportSession(newSession);
      setNewSession({ type: 'video', issue_description: '', preferred_time: '' });
      setShowNewSessionForm(false);
    } catch (error) {
      console.error('Failed to create session:', error);
    }
  };

  const handlePayment = async () => {
    try {
      if (sessionType === 'subscription') {
        await createSubscriptionSession();
      } else {
        await createOneTimeSession();
      }
      // After successful payment, create the session
      await createSupportSession(newSession);
      setPaymentRequired(false);
      setShowNewSessionForm(false);
      setNewSession({ type: 'video', issue_description: '', preferred_time: '' });
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again or contact support.');
    }
  };

  const startVideo = async (sessionId) => {
    try {
      await startVideoSession(sessionId);
    } catch (error) {
      console.error('Failed to start video session:', error);
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1>Video Support</h1>
        <p style={{ marginBottom: '2rem' }}>
          Please sign in to access video troubleshooting and support features.
        </p>
      </div>
    );
  }

  const pendingSessions = supportSessions.filter(session => session.status === 'pending');
  const completedSessions = supportSessions.filter(session => session.status === 'completed');

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Video Support</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowNewSessionForm(true)}
        >
          Request Support
        </button>
      </div>

      {/* Active Session */}
      {activeSession && (
        <div className="card" style={{ marginBottom: '2rem', border: '2px solid #007bff' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
            <Video size={32} style={{ marginRight: '1rem', color: '#007bff' }} />
            <div>
              <h2>Live Support Session</h2>
              <p style={{ color: '#666' }}>Connected to tech expert</p>
            </div>
          </div>

          <div className="video-interface">
            <div style={{ textAlign: 'center' }}>
              <Video size={64} style={{ marginBottom: '1rem' }} />
              <h3>Video Call Active</h3>
              <p>Room ID: {activeSession.video_room_id}</p>
              <p style={{ marginTop: '2rem', fontSize: '1rem' }}>
                Session Issue: {activeSession.issue_description}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <button className="btn btn-outline">
              <MessageSquare size={20} style={{ marginRight: '0.5rem' }} />
              Chat
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => endSession(activeSession.id, 'Session completed successfully')}
            >
              End Session
            </button>
          </div>
        </div>
      )}

      {/* Subscription Status */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>Your Support Plan</h2>
        {subscription ? (
          <div style={{ display: 'flex', alignItems: 'center', color: '#28a745' }}>
            <CheckCircle size={24} style={{ marginRight: '0.5rem' }} />
            <span>Active Monthly Subscription - Unlimited Support</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', color: '#ffc107' }}>
            <AlertCircle size={24} style={{ marginRight: '0.5rem' }} />
            <span>No active subscription - Pay per session ($49)</span>
          </div>
        )}
      </div>

      {/* Pending Sessions */}
      {pendingSessions.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2>Pending Support Requests</h2>
          <div className="card-grid">
            {pendingSessions.map(session => (
              <div key={session.id} className="support-session">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <Clock size={24} style={{ marginRight: '0.5rem', color: '#ffc107' }} />
                  <div>
                    <h3>Support Request</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                      Created: {new Date(session.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <p style={{ marginBottom: '1rem' }}>
                  <strong>Issue:</strong> {session.issue_description}
                </p>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => startVideo(session.id)}
                    disabled={loading}
                  >
                    {loading ? 'Starting...' : 'Start Video Call'}
                  </button>
                  <button className="btn btn-outline">
                    Reschedule
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Support History */}
      {completedSessions.length > 0 && (
        <div>
          <h2>Support History</h2>
          <div className="card-grid">
            {completedSessions.map(session => (
              <div key={session.id} className="support-session completed">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <CheckCircle size={24} style={{ marginRight: '0.5rem', color: '#28a745' }} />
                  <div>
                    <h3>Completed Session</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                      {new Date(session.completed_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <p style={{ marginBottom: '0.5rem' }}>
                  <strong>Issue:</strong> {session.issue_description}
                </p>
                <p style={{ color: '#28a745' }}>
                  <strong>Resolution:</strong> {session.resolution}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {supportSessions.length === 0 && !activeSession && (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Video size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <h2>No Support Sessions Yet</h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>
            Get personalized, face-to-face help from our tech experts.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setShowNewSessionForm(true)}
          >
            Request Your First Session
          </button>
        </div>
      )}

      {/* New Session Modal */}
      {showNewSessionForm && !paymentRequired && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '90%',
            maxWidth: '600px'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Request Video Support</h2>
            
            <form onSubmit={handleCreateSession}>
              <div className="form-group">
                <label className="form-label">What do you need help with?</label>
                <textarea
                  className="form-input"
                  value={newSession.issue_description}
                  onChange={(e) => setNewSession({ ...newSession, issue_description: e.target.value })}
                  rows="4"
                  placeholder="Describe the technical issue you're experiencing..."
                  required
                  style={{ resize: 'vertical', minHeight: '100px' }}
                />
                <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                  The more details you provide, the better we can help you.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label">Preferred Call Time (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  value={newSession.preferred_time}
                  onChange={(e) => setNewSession({ ...newSession, preferred_time: e.target.value })}
                  placeholder="e.g., Tomorrow afternoon, weekday mornings"
                />
              </div>

              {!subscription && (
                <div style={{
                  background: '#fff3cd',
                  border: '1px solid #ffeaa7',
                  borderRadius: '6px',
                  padding: '1rem',
                  marginBottom: '1rem'
                }}>
                  <strong>Payment Required:</strong> This session will cost $49. 
                  Consider subscribing for unlimited support at $29/month.
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowNewSessionForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {subscription ? 'Request Session' : 'Continue to Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {paymentRequired && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            width: '90%',
            maxWidth: '500px',
            textAlign: 'center'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Choose Payment Option</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div 
                className="card" 
                style={{ 
                  cursor: 'pointer', 
                  border: sessionType === 'one-time' ? '2px solid #007bff' : '2px solid #ddd',
                  backgroundColor: sessionType === 'one-time' ? '#f0f8ff' : '#fff'
                }}
                onClick={() => setSessionType('one-time')}
              >
                <h3>One-Time Session - $49</h3>
                <p>Pay for this session only</p>
              </div>
              
              <div 
                className="card" 
                style={{ 
                  cursor: 'pointer', 
                  border: sessionType === 'subscription' ? '2px solid #007bff' : '2px solid #ddd',
                  backgroundColor: sessionType === 'subscription' ? '#f0f8ff' : '#fff'
                }}
                onClick={() => setSessionType('subscription')}
              >
                <h3>Monthly Subscription - $29/month</h3>
                <p>Unlimited support sessions</p>
                <div style={{ 
                  background: '#d4edda', 
                  color: '#155724', 
                  padding: '0.5rem', 
                  borderRadius: '4px', 
                  marginTop: '0.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 'bold'
                }}>
                  Best Value!
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                className="btn btn-outline"
                onClick={() => setPaymentRequired(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handlePayment}
                disabled={!sessionType}
              >
                Pay with Crypto Wallet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoSupport;