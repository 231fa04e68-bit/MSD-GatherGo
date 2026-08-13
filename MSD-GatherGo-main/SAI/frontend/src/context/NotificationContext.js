import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const NotificationContext = createContext(null);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return context;
};

const ToastItem = ({ toast, onRemove }) => {
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  };
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };

  return (
    <div
      className={`${colors[toast.type] || colors.info} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in`}
      role="alert"
    >
      <i className={`fas ${icons[toast.type] || icons.info}`}></i>
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-white/80 hover:text-white ml-2"
        aria-label="Dismiss"
      >
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

const ConfirmDialog = ({ message, title, confirmLabel, cancelLabel, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4">
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8" role="dialog" aria-modal="true">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-question text-white text-2xl"></i>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title || 'Confirm Action'}</h3>
        <p className="text-gray-600 mb-6 whitespace-pre-line">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
          >
            {cancelLabel || 'Cancel'}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all font-medium"
          >
            {confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  </div>
);

const AlertDialog = ({ message, title, onClose }) => (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4">
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8" role="dialog" aria-modal="true">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-info-circle text-white text-2xl"></i>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title || 'Notice'}</h3>
        <p className="text-gray-600 mb-6 whitespace-pre-line">{message}</p>
        <button
          onClick={onClose}
          className="w-full px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all font-medium"
        >
          OK
        </button>
      </div>
    </div>
  </div>
);

let globalNotificationHandlers = null;

export const getNotificationHandlers = () => globalNotificationHandlers;

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  const [alertState, setAlertState] = useState(null);
  const toastIdRef = useRef(0);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
  }, [removeToast]);

  const showConfirm = useCallback((message, options = {}) => {
    return new Promise((resolve) => {
      setConfirmState({
        message,
        title: options.title,
        confirmLabel: options.confirmLabel,
        cancelLabel: options.cancelLabel,
        onConfirm: () => {
          setConfirmState(null);
          resolve(true);
        },
        onCancel: () => {
          setConfirmState(null);
          resolve(false);
        }
      });
    });
  }, []);

  const showAlert = useCallback((message, options = {}) => {
    return new Promise((resolve) => {
      setAlertState({
        message,
        title: options.title,
        onClose: () => {
          setAlertState(null);
          resolve();
        }
      });
    });
  }, []);

  globalNotificationHandlers = { showToast, showConfirm, showAlert };

  return (
    <NotificationContext.Provider value={{ showToast, showConfirm, showAlert }}>
      {children}
      <div className="fixed top-4 right-4 z-[9998] flex flex-col gap-2 max-w-sm">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
      {confirmState && <ConfirmDialog {...confirmState} />}
      {alertState && <AlertDialog {...alertState} />}
    </NotificationContext.Provider>
  );
};
