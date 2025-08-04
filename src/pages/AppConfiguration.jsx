import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { 
  Settings, 
  Type, 
  Eye, 
  Volume2, 
  Smartphone,
  CheckCircle,
  Sliders
} from 'lucide-react';

function AppConfiguration() {
  const { user } = useUser();
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [configurations, setConfigurations] = useState({});

  const commonConfigurations = [
    {
      id: 'text-size',
      name: 'Text Size',
      icon: Type,
      description: 'Make text larger and easier to read',
      category: 'Accessibility',
      steps: [
        'Go to Settings on your device',
        'Look for "Display" or "Accessibility" options',
        'Find "Text Size" or "Font Size"',
        'Choose "Large" or "Extra Large"',
        'Test the change by opening any app'
      ],
      devices: ['smartphone', 'tablet']
    },
    {
      id: 'high-contrast',
      name: 'High Contrast Display',
      icon: Eye,
      description: 'Increase contrast for better visibility',
      category: 'Accessibility',
      steps: [
        'Open Settings',
        'Go to Accessibility',
        'Find "Display" or "Vision" options',
        'Turn on "High Contrast Text"',
        'Adjust until comfortable'
      ],
      devices: ['smartphone', 'tablet', 'laptop']
    },
    {
      id: 'volume-control',
      name: 'Volume & Sound',
      icon: Volume2,
      description: 'Optimize audio settings for better hearing',
      category: 'Audio',
      steps: [
        'Go to Settings > Sounds',
        'Increase ringtone and notification volumes',
        'Turn on "Vibrate on Ring"',
        'Set up custom ringtones for important contacts',
        'Test all sound settings'
      ],
      devices: ['smartphone', 'tablet']
    },
    {
      id: 'home-screen',
      name: 'Simplified Home Screen',
      icon: Smartphone,
      description: 'Organize apps for easy access',
      category: 'Organization',
      steps: [
        'Remove unused apps from home screen',
        'Create folders for similar apps (Photos, Games, etc.)',
        'Move most-used apps to the main screen',
        'Make app icons larger if possible',
        'Set up widgets for weather, calendar, etc.'
      ],
      devices: ['smartphone', 'tablet']
    },
    {
      id: 'emergency-features',
      name: 'Emergency Features',
      icon: Settings,
      description: 'Set up emergency contacts and features',
      category: 'Safety',
      steps: [
        'Go to Settings > Emergency SOS',
        'Add emergency contacts',
        'Enable "Call with Side Button"',
        'Set up Medical ID with important health info',
        'Test the emergency feature (carefully!)'
      ],
      devices: ['smartphone', 'tablet']
    },
    {
      id: 'browser-settings',
      name: 'Browser Configuration',
      icon: Sliders,
      description: 'Make web browsing safer and easier',
      category: 'Internet',
      steps: [
        'Open your web browser (Chrome, Safari, etc.)',
        'Go to Settings or Preferences',
        'Increase text size to 120% or higher',
        'Enable popup blocker',
        'Set up secure browsing and fraud protection'
      ],
      devices: ['smartphone', 'tablet', 'laptop']
    }
  ];

  const { devices } = useUser();

  const startConfiguration = (config, device) => {
    setSelectedDevice(device);
    setConfigurations({
      ...configurations,
      [`${config.id}_${device.id}`]: {
        config,
        device,
        currentStep: 0,
        completedSteps: [],
        started: true
      }
    });
  };

  const completeStep = (configKey, stepIndex) => {
    setConfigurations(prev => ({
      ...prev,
      [configKey]: {
        ...prev[configKey],
        completedSteps: [...prev[configKey].completedSteps, stepIndex],
        currentStep: stepIndex + 1
      }
    }));
  };

  const completeConfiguration = (configKey) => {
    setConfigurations(prev => ({
      ...prev,
      [configKey]: {
        ...prev[configKey],
        completed: true
      }
    }));
    setSelectedDevice(null);
  };

  const goBackToOverview = () => {
    setSelectedDevice(null);
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1>App Configuration</h1>
        <p style={{ marginBottom: '2rem' }}>
          Please sign in to access app configuration features.
        </p>
      </div>
    );
  }

  // Show active configuration
  const activeConfig = selectedDevice && Object.values(configurations).find(
    config => config.device?.id === selectedDevice.id && config.started && !config.completed
  );

  if (activeConfig) {
    const IconComponent = activeConfig.config.icon;
    const steps = activeConfig.config.steps;
    const isLastStep = activeConfig.currentStep >= steps.length;
    const configKey = `${activeConfig.config.id}_${activeConfig.device.id}`;

    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <button
          className="btn btn-outline"
          onClick={goBackToOverview}
          style={{ marginBottom: '2rem' }}
        >
          ← Back to Configurations
        </button>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
          <IconComponent size={48} style={{ marginRight: '1rem', color: '#007bff' }} />
          <div>
            <h1>Configuring {activeConfig.config.name}</h1>
            <p style={{ color: '#666', fontSize: '1.1rem' }}>
              On your {activeConfig.device.model} - Step {Math.min(activeConfig.currentStep + 1, steps.length)} of {steps.length}
            </p>
          </div>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {steps.map((step, index) => {
            const isCompleted = activeConfig.completedSteps.includes(index);
            const isCurrent = index === activeConfig.currentStep;

            return (
              <div
                key={index}
                className={`setup-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className={`step-number ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted ? <CheckCircle size={20} /> : index + 1}
                </div>
                
                <div style={{ marginLeft: '3rem' }}>
                  <h3>Step {index + 1}</h3>
                  <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{step}</p>
                  
                  {isCurrent && (
                    <button
                      className="btn btn-primary"
                      onClick={() => completeStep(configKey, index)}
                      style={{ marginTop: '1rem' }}
                    >
                      I've Done This Step
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {isLastStep && (
            <div className="card" style={{ textAlign: 'center', marginTop: '2rem' }}>
              <CheckCircle size={64} style={{ color: '#28a745', marginBottom: '1rem' }} />
              <h2>Configuration Complete!</h2>
              <p style={{ marginBottom: '2rem' }}>
                Great job! {activeConfig.config.name} has been configured on your {activeConfig.device.model}.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => completeConfiguration(configKey)}
              >
                Finish Configuration
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Show overview
  const availableDevices = devices.filter(device => device.setup_status === 'completed');
  const configsByCategory = commonConfigurations.reduce((acc, config) => {
    if (!acc[config.category]) {
      acc[config.category] = [];
    }
    acc[config.category].push(config);
    return acc;
  }, {});

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1>App Configuration</h1>
      <p style={{ marginBottom: '3rem', fontSize: '1.1rem' }}>
        Customize your apps and settings for easier senior-friendly use. 
        Select a device and configuration to get started.
      </p>

      {availableDevices.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Settings size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <h2>No Devices Available</h2>
          <p style={{ marginBottom: '2rem', color: '#666' }}>
            Please complete device setup first before configuring apps.
          </p>
          <a href="/device-setup" className="btn btn-primary">
            Set Up a Device
          </a>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '3rem' }}>
            <h2>Your Devices</h2>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              {availableDevices.map(device => (
                <button
                  key={device.id}
                  className={`btn ${selectedDevice?.id === device.id ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setSelectedDevice(device)}
                >
                  {device.model}
                </button>
              ))}
            </div>
          </div>

          {selectedDevice && (
            <>
              <h2>Available Configurations for {selectedDevice.model}</h2>
              
              {Object.entries(configsByCategory).map(([category, configs]) => (
                <div key={category} style={{ marginBottom: '3rem' }}>
                  <h3 style={{ 
                    marginBottom: '1.5rem', 
                    paddingBottom: '0.5rem', 
                    borderBottom: '2px solid #007bff',
                    color: '#007bff'
                  }}>
                    {category}
                  </h3>
                  
                  <div className="card-grid">
                    {configs
                      .filter(config => config.devices.includes(selectedDevice.type))
                      .map(config => {
                        const IconComponent = config.icon;
                        const configKey = `${config.id}_${selectedDevice.id}`;
                        const configState = configurations[configKey];
                        const isCompleted = configState?.completed;
                        const isInProgress = configState?.started && !configState?.completed;

                        return (
                          <div key={config.id} className="card">
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                              <IconComponent 
                                size={40} 
                                style={{ 
                                  marginRight: '1rem', 
                                  color: isCompleted ? '#28a745' : '#007bff' 
                                }} 
                              />
                              <div style={{ flex: 1 }}>
                                <h3>{config.name}</h3>
                                {(isCompleted || isInProgress) && (
                                  <div style={{
                                    display: 'inline-block',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold',
                                    marginTop: '0.5rem',
                                    backgroundColor: isCompleted ? '#d4edda' : '#fff3cd',
                                    color: isCompleted ? '#155724' : '#856404'
                                  }}>
                                    {isCompleted ? 'Completed' : 'In Progress'}
                                  </div>
                                )}
                              </div>
                              {isCompleted && (
                                <CheckCircle size={24} style={{ color: '#28a745' }} />
                              )}
                            </div>

                            <p style={{ marginBottom: '1.5rem', color: '#666' }}>
                              {config.description}
                            </p>

                            <button
                              className="btn btn-primary"
                              onClick={() => startConfiguration(config, selectedDevice)}
                              disabled={isCompleted}
                            >
                              {isCompleted ? 'Completed' : isInProgress ? 'Continue' : 'Start Configuration'}
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default AppConfiguration;