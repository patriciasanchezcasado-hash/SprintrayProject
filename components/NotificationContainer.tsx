import React, { useState, useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { Notification as NotificationData, NotificationType } from '../types';

interface NotificationCardProps {
  notification: NotificationData;
  onDismiss: (id: number) => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({ notification, onDismiss }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Start exit animation slightly before auto-dismiss from context
    const timer = setTimeout(() => {
      setIsExiting(true);
    }, 4700); 

    return () => clearTimeout(timer);
  }, [notification.id]);
  
  useEffect(() => {
    if (isExiting) {
      // Remove the element after the animation completes
      const timer = setTimeout(() => {
        onDismiss(notification.id);
      }, 300); 
      return () => clearTimeout(timer);
    }
  }, [isExiting, notification.id, onDismiss]);

  const handleDismiss = () => {
    setIsExiting(true);
  };
  
  const baseClasses = "relative w-full max-w-sm p-4 rounded-lg shadow-lg text-white transition-all duration-300 ease-in-out transform";
  const positionClasses = isExiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0';
  
  const typeClasses = {
    [NotificationType.Success]: 'bg-green-500',
    [NotificationType.Error]: 'bg-red-500',
    [NotificationType.Info]: 'bg-blue-500',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[notification.type]} ${positionClasses}`} role="alert">
      <p>{notification.message}</p>
      <button onClick={handleDismiss} className="absolute top-1 right-1 p-1" aria-label="Cerrar notificación">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div aria-live="assertive" className="fixed top-5 right-5 z-[100] w-full max-w-sm space-y-4">
        {notifications.map(notification => (
          <NotificationCard 
            key={notification.id} 
            notification={notification}
            onDismiss={removeNotification}
          />
        ))}
    </div>
  );
};

export default NotificationContainer;
