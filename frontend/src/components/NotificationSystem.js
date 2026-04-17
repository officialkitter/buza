import React, { useState, useCallback } from 'react';
import { Snackbar, Alert } from '@mui/material';

function NotificationSystem() {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now();
    const notification = { id, message, type };
    
    setNotifications(prev => [...prev, notification]);
    
    if (duration > 0) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, duration);
    }
    
    return id;
  }, []);

  const closeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return {
    showNotification,
    NotificationDisplay: notifications.map((notif) => (
      <Snackbar
        key={notif.id}
        open={true}
        autoHideDuration={3000}
        onClose={() => closeNotification(notif.id)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={() => closeNotification(notif.id)}
          severity={notif.type}
          sx={{
            width: '100%',
            borderRadius: '10px',
            fontWeight: 600,
          }}
        >
          {notif.message}
        </Alert>
      </Snackbar>
    )),
  };
}

// Export a global notification hook
export const useNotification = (() => {
  let callbacks = [];

  const subscribe = (callback) => {
    callbacks.push(callback);
    return () => {
      callbacks = callbacks.filter(cb => cb !== callback);
    };
  };

  const notify = (message, type = 'success', duration = 3000) => {
    callbacks.forEach(cb => cb(message, type, duration));
  };

  return { notify, subscribe };
})();

export default NotificationSystem;
