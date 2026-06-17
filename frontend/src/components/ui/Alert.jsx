// src/components/ui/Alert.jsx
import React from 'react';

const Alert = ({ 
  type = 'info', 
  title = '', 
  message = '', 
  onClose = null,
  className = ''
}) => {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: '✓',
      color: 'text-green-800'
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: '✕',
      color: 'text-red-800'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: '⚠',
      color: 'text-yellow-800'
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: 'ℹ',
      color: 'text-blue-800'
    }
  };

  const style = styles[type] || styles.info;

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-4 flex gap-3 ${className}`}>
      <div className={`text-xl flex-shrink-0 ${style.color}`}>{style.icon}</div>
      <div className="flex-1">
        {title && <h3 className={`font-semibold ${style.color}`}>{title}</h3>}
        {message && <p className={`text-sm ${style.color}`}>{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`text-lg ${style.color} hover:opacity-70 flex-shrink-0`}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
