import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [devices, setDevices] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock user authentication and data loading
  useEffect(() => {
    const savedUser = localStorage.getItem('techbuddy_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      loadUserDevices(userData.id);
      loadUserSubscription(userData.id);
    }
  }, []);

  const login = async (email, name, age) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userData = {
        id: Date.now().toString(),
        email,
        name,
        age,
        created_at: new Date().toISOString()
      };
      
      setUser(userData);
      localStorage.setItem('techbuddy_user', JSON.stringify(userData));
      
      // Initialize with sample devices
      const sampleDevices = [
        {
          id: '1',
          type: 'smartphone',
          model: 'iPhone 12',
          os_version: 'iOS 16',
          setup_status: 'pending'
        }
      ];
      setDevices(sampleDevices);
      localStorage.setItem(`devices_${userData.id}`, JSON.stringify(sampleDevices));
      
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setDevices([]);
    setSubscription(null);
    localStorage.removeItem('techbuddy_user');
  };

  const loadUserDevices = (userId) => {
    const savedDevices = localStorage.getItem(`devices_${userId}`);
    if (savedDevices) {
      setDevices(JSON.parse(savedDevices));
    }
  };

  const loadUserSubscription = (userId) => {
    const savedSubscription = localStorage.getItem(`subscription_${userId}`);
    if (savedSubscription) {
      setSubscription(JSON.parse(savedSubscription));
    }
  };

  const addDevice = (device) => {
    const newDevice = {
      ...device,
      id: Date.now().toString(),
      setup_status: 'pending'
    };
    const updatedDevices = [...devices, newDevice];
    setDevices(updatedDevices);
    if (user) {
      localStorage.setItem(`devices_${user.id}`, JSON.stringify(updatedDevices));
    }
  };

  const updateDevice = (deviceId, updates) => {
    const updatedDevices = devices.map(device =>
      device.id === deviceId ? { ...device, ...updates } : device
    );
    setDevices(updatedDevices);
    if (user) {
      localStorage.setItem(`devices_${user.id}`, JSON.stringify(updatedDevices));
    }
  };

  const updateSubscription = (subscriptionData) => {
    setSubscription(subscriptionData);
    if (user) {
      localStorage.setItem(`subscription_${user.id}`, JSON.stringify(subscriptionData));
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      devices,
      subscription,
      loading,
      login,
      logout,
      addDevice,
      updateDevice,
      updateSubscription
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}