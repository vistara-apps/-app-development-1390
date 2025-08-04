import React from 'react';
import { useUser } from '../context/UserContext';
import { useSupport } from '../context/SupportContext';
import { 
  User, 
  Smartphone, 
  Calendar, 
  CheckCircle,
  Clock,
  Video,
  Settings,
  BookOpen,
  TrendingUp
} from 'lucide-react';

function Dashboard() {
  const { user, devices, subscription } = useUser();
  const { supportSessions } = useSupport();

  if (!user) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1>Dashboard</h1>
        <p style={{ marginBottom: '2rem' }}>
          Please sign in to access your dashboard.
        </p>
      </div>
    );
  }

  const completedDeviceSetups = devices.filter(device => device.setup_status === 'completed').length;
  const pendingSetups = devices.filter(device => device.setup_status === 'pending').length;
  const completedSessions = supportSessions.filter(session => session.status === 'completed').length;
  const pendingSessions = supportSessions.filter(session => session.status === 'pending').length;

  const upcomingTasks = [
    ...(pendingSetups > 0 ? [{ 
      type: 'setup', 
      title: `Complete setup for ${pendingSetups} device${pendingSetups > 1 ? 's' : ''}`,
      icon: Smartphone,
      link: '/device-setup'
    }] : []),
    ...(pendingSessions > 0 ? [{
      type: 'session',
      title: `${pendingSessions} support session${pendingSessions > 1 ? 's' : ''} pending`,
      icon: Video,
      link: '/video-support'
    }] : [])
  ];

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      {/* Welcome Section */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3rem' }}>
        <User size={48} style={{ marginRight: '1rem', color: '#007bff' }} />
        <div>
          <h1>Welcome back, {user.name}!</h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Here's your technology support overview
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="card-grid" style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Smartphone size={40} style={{ color: '#007bff', marginBottom: '1rem' }} />
          <h3>{devices.length}</h3>
          <p>Total Devices</p>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            {completedDeviceSetups} fully configured
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <Video size={40} style={{ color: '#28a745', marginBottom: '1rem' }} />
          <h3>{supportSessions.length}</h3>
          <p>Support Sessions</p>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            {completedSessions} completed
          </div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <CheckCircle size={40} style={{ color: '#ffc107', marginBottom: '1rem' }} />
          <h3>
            {subscription ? 'Active' : 'None'}
          </h3>
          <p>Subscription Status</p>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            {subscription ? '$29/month' : 'Pay per session'}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Quick Actions</h2>
        <div className="card-grid">
          <div className="card">
            <Video size={32} style={{ color: '#007bff', marginBottom: '1rem' }} />
            <h3>Get Video Support</h3>
            <p>Connect with a tech expert for live help</p>
            <a href="/video-support" className="btn btn-primary">
              Start Session
            </a>
          </div>

          <div className="card">
            <Smartphone size={32} style={{ color: '#28a745', marginBottom: '1rem' }} />
            <h3>Set Up Device</h3>
            <p>Add and configure a new device</p>
            <a href="/device-setup" className="btn btn-outline">
              Add Device
            </a>
          </div>

          <div className="card">
            <Settings size={32} style={{ color: '#ffc107', marginBottom: '1rem' }} />
            <h3>Configure Apps</h3>
            <p>Make your apps more senior-friendly</p>
            <a href="/app-configuration" className="btn btn-outline">
              Configure
            </a>
          </div>

          <div className="card">
            <BookOpen size={32} style={{ color: '#17a2b8', marginBottom: '1rem' }} />
            <h3>Browse Guides</h3>
            <p>Learn with step-by-step tutorials</p>
            <a href="/guides" className="btn btn-outline">
              View Guides
            </a>
          </div>
        </div>
      </div>

      {/* Tasks & Reminders */}
      {upcomingTasks.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Tasks & Reminders</h2>
          {upcomingTasks.map((task, index) => {
            const IconComponent = task.icon;
            return (
              <div key={index} className="card" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '1rem',
                backgroundColor: '#fff3cd'
              }}>
                <IconComponent size={24} style={{ marginRight: '1rem', color: '#856404' }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: '0.5rem', color: '#856404' }}>{task.title}</h3>
                </div>
                <a href={task.link} className="btn btn-outline">
                  Complete
                </a>
              </div>
            );
          })}
        </div>
      )}

      {/* Recent Activity */}
      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Activity</h2>
        
        {supportSessions.length === 0 && devices.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <TrendingUp size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
            <h3>No Activity Yet</h3>
            <p style={{ marginBottom: '2rem', color: '#666' }}>
              Start by setting up your first device or requesting support!
            </p>
            <a href="/device-setup" className="btn btn-primary">
              Set Up First Device
            </a>
          </div>
        ) : (
          <div className="card">
            {/* Recent Support Sessions */}
            {supportSessions.slice(0, 3).map(session => (
              <div key={session.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '1rem 0',
                borderBottom: '1px solid #e9ecef'
              }}>
                <Video size={20} style={{ marginRight: '1rem', color: '#007bff' }} />
                <div style={{ flex: 1 }}>
                  <h4>Support Session</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {session.issue_description.substring(0, 50)}...
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    backgroundColor: session.status === 'completed' ? '#d4edda' : '#fff3cd',
                    color: session.status === 'completed' ? '#155724' : '#856404'
                  }}>
                    {session.status}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>
                    {new Date(session.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}

            {/* Recent Devices */}
            {devices.slice(0, 2).map(device => (
              <div key={device.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                padding: '1rem 0',
                borderBottom: '1px solid #e9ecef'
              }}>
                <Smartphone size={20} style={{ marginRight: '1rem', color: '#28a745' }} />
                <div style={{ flex: 1 }}>
                  <h4>{device.model}</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {device.type} • {device.os_version}
                  </p>
                </div>
                <div style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  backgroundColor: device.setup_status === 'completed' ? '#d4edda' : '#fff3cd',
                  color: device.setup_status === 'completed' ? '#155724' : '#856404'
                }}>
                  {device.setup_status === 'completed' ? 'Setup Complete' : 'Setup Pending'}
                </div>
              </div>
            ))}

            {(supportSessions.length > 3 || devices.length > 2) && (
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p style={{ color: '#666' }}>
                  View more activity in individual sections
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subscription Prompt */}
      {!subscription && (
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white', 
          padding: '2rem', 
          borderRadius: '12px', 
          textAlign: 'center',
          marginTop: '3rem'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Upgrade to Unlimited Support</h2>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
            Get unlimited video sessions, priority scheduling, and family account sharing for just $29/month.
          </p>
          <a href="/pricing" className="btn btn-secondary">
            View Plans
          </a>
        </div>
      )}
    </div>
  );
}

export default Dashboard;