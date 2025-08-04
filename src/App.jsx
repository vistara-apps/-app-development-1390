import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DeviceSetup from './pages/DeviceSetup';
import AppConfiguration from './pages/AppConfiguration';
import VideoSupport from './pages/VideoSupport';
import Guides from './pages/Guides';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';
import { UserProvider } from './context/UserContext';
import { SupportProvider } from './context/SupportContext';

function App() {
  return (
    <UserProvider>
      <SupportProvider>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/device-setup" element={<DeviceSetup />} />
              <Route path="/app-configuration" element={<AppConfiguration />} />
              <Route path="/video-support" element={<VideoSupport />} />
              <Route path="/guides" element={<Guides />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </SupportProvider>
    </UserProvider>
  );
}

export default App;