import { getNotificationHandlers } from '../context/NotificationContext';

/**
 * Check if the application is running in production environment
 */
export const isProduction = () => {
  return process.env.NODE_ENV === 'production' ||
         (window.location.hostname !== 'localhost' &&
         window.location.hostname !== '127.0.0.1');
};

/**
 * Show in-app toast notification
 */
export const showToast = (message, type = 'info') => {
  const handlers = getNotificationHandlers();
  if (handlers) {
    handlers.showToast(message, type);
  } else {
    console.log(`[${type.toUpperCase()}] ${message}`);
  }
};

/**
 * Show in-app confirm dialog (returns Promise<boolean>)
 */
export const showConfirm = (message, options = {}) => {
  const handlers = getNotificationHandlers();
  if (handlers) {
    return handlers.showConfirm(message, options);
  }
  return Promise.resolve(window.confirm(message));
};

/**
 * Show in-app alert dialog (returns Promise<void>)
 */
export const showAlert = (message, options = {}) => {
  const handlers = getNotificationHandlers();
  if (handlers) {
    return handlers.showAlert(message, options);
  }
  window.alert(message);
  return Promise.resolve();
};

/** @deprecated Use showToast instead */
export const showProductionToast = showToast;

/** @deprecated Use showAlert instead */
export const showProductionAlert = showAlert;
