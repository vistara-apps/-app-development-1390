import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from './UserContext';

const SupportContext = createContext();

export function SupportProvider({ children }) {
  const { user } = useUser();
  const [supportSessions, setSupportSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadSupportSessions(user.id);
    }
  }, [user]);

  const loadSupportSessions = (userId) => {
    const savedSessions = localStorage.getItem(`support_sessions_${userId}`);
    if (savedSessions) {
      setSupportSessions(JSON.parse(savedSessions));
    }
  };

  const createSupportSession = async (sessionData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newSession = {
        id: Date.now().toString(),
        type: sessionData.type,
        issue_description: sessionData.issue_description,
        status: 'pending',
        created_at: new Date().toISOString(),
        user_id: user.id
      };
      
      const updatedSessions = [...supportSessions, newSession];
      setSupportSessions(updatedSessions);
      localStorage.setItem(`support_sessions_${user.id}`, JSON.stringify(updatedSessions));
      
      return newSession;
    } catch (error) {
      console.error('Failed to create support session:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const startVideoSession = async (sessionId) => {
    setLoading(true);
    try {
      // Simulate video session initialization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const session = supportSessions.find(s => s.id === sessionId);
      if (session) {
        const updatedSession = {
          ...session,
          status: 'in-progress',
          video_room_id: `room_${Date.now()}`
        };
        
        const updatedSessions = supportSessions.map(s =>
          s.id === sessionId ? updatedSession : s
        );
        
        setSupportSessions(updatedSessions);
        setActiveSession(updatedSession);
        localStorage.setItem(`support_sessions_${user.id}`, JSON.stringify(updatedSessions));
        
        return updatedSession.video_room_id;
      }
    } catch (error) {
      console.error('Failed to start video session:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const endSession = (sessionId, resolution) => {
    const updatedSessions = supportSessions.map(session =>
      session.id === sessionId 
        ? { 
            ...session, 
            status: 'completed',
            resolution,
            completed_at: new Date().toISOString()
          }
        : session
    );
    
    setSupportSessions(updatedSessions);
    setActiveSession(null);
    
    if (user) {
      localStorage.setItem(`support_sessions_${user.id}`, JSON.stringify(updatedSessions));
    }
  };

  return (
    <SupportContext.Provider value={{
      supportSessions,
      activeSession,
      loading,
      createSupportSession,
      startVideoSession,
      endSession
    }}>
      {children}
    </SupportContext.Provider>
  );
}

export function useSupport() {
  const context = useContext(SupportContext);
  if (!context) {
    throw new Error('useSupport must be used within a SupportProvider');
  }
  return context;
}