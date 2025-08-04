import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { 
  Smartphone, 
  Tablet, 
  Laptop, 
  CheckCircle, 
  Circle,
  Plus,
  Settings
} from 'lucide-react';

function DeviceSetup() {
  const { user, devices, addDevice, updateDevice } = useUser();
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [newDevice, setNewDevice] = useState({
    type: '',
    model: '',
    os_version: ''
  });
  const [currentSetup, setCurrentSetup] = useState(null);

  const deviceTypes = [
    { value: 'smartphone', label: 'Smartphone', icon: Smartphone },
    { value: 'tablet', label: 'Tablet', icon: Tablet },
    { value: 'laptop', label: 'Laptop/Computer', icon: Laptop }
  ];

  const setupSteps = {
    smartphone: [
      {
        title: 'Power on your device',
        description: 'Hold the power button until you see the Apple or Android logo.',
        tips: 'The power button is usually on the right side of the phone.'
      },
      {
        title: 'Connect to Wi-Fi',
        description: 'Select your home Wi-Fi network and enter the password.',
        tips: 'Your Wi-Fi password is usually on a sticker on your router.'
      },
      {
        title: 'Sign in with your account',
        description: 'Use your Apple ID or Google account to sign in.',
        tips: 'This is the same account you use for email if you have Gmail or iCloud.'
      },
      {
        title: 'Adjust text size',
        description: 'Go to Settings > Display > Text Size and choose a comfortable size.',
        tips: 'Making text larger will make everything easier to read.'
      },
      {
        title: 'Set up emergency contacts',
        description: 'Add your family members as emergency contacts.',
        tips: 'This allows emergency services to contact your family if needed.'
      }
    ],
    tablet: [
      {
        title: 'Power on your tablet',
        description: 'Press and hold the power button until the screen lights up.',
        tips: 'The power button is usually on the top or side edge.'
      },
      {
        title: 'Connect to Wi-Fi',
        description: 'Find and select your home Wi-Fi network.',
        tips: 'Make sure you\'re close to your Wi-Fi router for the best connection.'
      },
      {
        title: 'Sign in to your account',
        description: 'Enter your Apple ID or Google account credentials.',
        tips: 'This allows you to download apps and sync your information.'
      },
      {
        title: 'Organize your home screen',
        description: 'Arrange apps so the ones you use most are easy to find.',
        tips: 'You can move apps by holding and dragging them.'
      },
      {
        title: 'Enable accessibility features',
        description: 'Turn on features like larger text and high contrast.',
        tips: 'These settings are in Settings > Accessibility.'
      }
    ],
    laptop: [
      {
        title: 'Connect power and turn on',
        description: 'Plug in the power cord and press the power button.',
        tips: 'Let the laptop charge for a few minutes before first use.'
      },
      {
        title: 'Complete initial setup',
        description: 'Follow the on-screen prompts to set up Windows or macOS.',
        tips: 'Take your time reading each screen carefully.'
      },
      {
        title: 'Connect to the internet',
        description: 'Connect to your Wi-Fi network or plug in an ethernet cable.',
        tips: 'A wired connection is often more reliable than Wi-Fi.'
      },
      {
        title: 'Update your system',
        description: 'Install any available system updates for security.',
        tips: 'This might take 30-60 minutes, so be patient.'
      },
      {
        title: 'Install essential software',
        description: 'Set up antivirus software and a web browser.',
        tips: 'Chrome, Firefox, or Safari are good browser choices.'
      }
    ]
  };

  const handleAddDevice = (e) => {
    e.preventDefault();
    if (!user) return;

    addDevice(newDevice);
    setNewDevice({ type: '', model: '', os_version: '' });
    setShowAddDevice(false);
  };

  const startSetup = (device) => {
    setCurrentSetup({
      device,
      currentStep: 0,
      completedSteps: []
    });
  };

  const completeStep = (stepIndex) => {
    setCurrentSetup(prev => ({
      ...prev,
      completedSteps: [...prev.completedSteps, stepIndex],
      currentStep: stepIndex + 1
    }));
  };

  const completeSetup = () => {
    updateDevice(currentSetup.device.id, { setup_status: 'completed' });
    setCurrentSetup(null);
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1>Device Setup</h1>
        <p style={{ marginBottom: '2rem' }}>
          Please sign in to access device setup and configuration features.
        </p>
      </div>
    );
  }

  if (currentSetup) {
    const steps = setupSteps[currentSetup.device.type] || [];
    const IconComponent = deviceTypes.find(type => type.value === currentSetup.device.type)?.icon || Settings;
    const isLastStep = currentSetup.currentStep >= steps.length;

    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
          <IconComponent size={48} style={{ marginRight: '1rem', color: '#007bff' }} />
          <div>
            <h1>Setting up your {currentSetup.device.model}</h1>
            <p style={{ color: '#666', fontSize: '1.1rem' }}>
              Step {Math.min(currentSetup.currentStep + 1, steps.length)} of {steps.length}
            </p>
          </div>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {steps.map((step, index) => {
            const isCompleted = currentSetup.completedSteps.includes(index);
            const isCurrent = index === currentSetup.currentStep;
            const isPending = index > currentSetup.currentStep;

            return (
              <div
                key={index}
                className={`setup-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className={`step-number ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted ? <CheckCircle size={20} /> : index + 1}
                </div>
                
                <div style={{ marginLeft: '3rem' }}>
                  <h3>{step.title}</h3>
                  <p style={{ marginBottom: '1rem' }}>{step.description}</p>
                  
                  {step.tips && (
                    <div style={{ 
                      background: '#f0f8ff', 
                      border: '1px solid #007bff', 
                      borderRadius: '6px', 
                      padding: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <strong>💡 Tip:</strong> {step.tips}
                    </div>
                  )}
                  
                  {isCurrent && (
                    <button
                      className="btn btn-primary"
                      onClick={() => completeStep(index)}
                      style={{ marginTop: '1rem' }}
                    >
                      Mark as Complete
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {isLastStep && (
            <div className="card" style={{ textAlign: 'center', marginTop: '2rem' }}>
              <CheckCircle size={64} style={{ color: '#28a745', marginBottom: '1rem' }} />
              <h2>Setup Complete!</h2>
              <p style={{ marginBottom: '2rem' }}>
                Congratulations! Your {currentSetup.device.model} is now ready to use.
              </p>
              <button
                className="btn btn-primary"
                onClick={completeSetup}
              >
                Finish Setup
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Your Devices</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddDevice(true)}
        >
          <Plus size={20} style={{ marginRight: '0.5rem' }} />
          Add Device
        </button>
      </div>

      {devices.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Settings size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <h2>No Devices Added Yet</h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>
            Add your first device to get started with our guided setup process.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddDevice(true)}
          >
            Add Your First Device
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {devices.map(device => {
            const IconComponent = deviceTypes.find(type => type.value === device.type)?.icon || Settings;
            const isSetupComplete = device.setup_status === 'completed';

            return (
              <div key={device.id} className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <IconComponent size={40} style={{ marginRight: '1rem', color: isSetupComplete ? '#28a745' : '#007bff' }} />
                  <div>
                    <h3>{device.model}</h3>
                    <p style={{ color: '#666', fontSize: '1rem' }}>
                      {deviceTypes.find(type => type.value === device.type)?.label}
                    </p>
                  </div>
                  {isSetupComplete && (
                    <CheckCircle size={24} style={{ color: '#28a745', marginLeft: 'auto' }} />
                  )}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <strong>OS Version:</strong> {device.os_version}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    backgroundColor: isSetupComplete ? '#d4edda' : '#fff3cd',
                    color: isSetupComplete ? '#155724' : '#856404'
                  }}>
                    {isSetupComplete ? 'Setup Complete' : 'Setup Pending'}
                  </div>
                </div>

                <button
                  className="btn btn-outline"
                  onClick={() => startSetup(device)}
                  disabled={isSetupComplete}
                >
                  {isSetupComplete ? 'Setup Complete' : 'Start Setup'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {showAddDevice && (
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
            maxWidth: '500px'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Add New Device</h2>
            
            <form onSubmit={handleAddDevice}>
              <div className="form-group">
                <label className="form-label">Device Type</label>
                <select
                  className="form-select"
                  value={newDevice.type}
                  onChange={(e) => setNewDevice({ ...newDevice, type: e.target.value })}
                  required
                >
                  <option value="">Select device type</option>
                  {deviceTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Device Model</label>
                <input
                  type="text"
                  className="form-input"
                  value={newDevice.model}
                  onChange={(e) => setNewDevice({ ...newDevice, model: e.target.value })}
                  placeholder="e.g., iPhone 12, iPad Air, MacBook Pro"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Operating System Version</label>
                <input
                  type="text"
                  className="form-input"
                  value={newDevice.os_version}
                  onChange={(e) => setNewDevice({ ...newDevice, os_version: e.target.value })}
                  placeholder="e.g., iOS 16, Android 12, Windows 11"
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowAddDevice(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Device
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DeviceSetup;