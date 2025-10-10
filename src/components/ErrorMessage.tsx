import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
  retry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onDismiss, 
  retry 
}) => {
  return (
    <div className="error-message">
      <div className="error-content">
        <div className="error-icon">⚠️</div>
        <div className="error-text">
          <h4>Error</h4>
          <p>{message}</p>
        </div>
        <div className="error-actions">
          {retry && (
            <button onClick={retry} className="retry-button">
              Retry
            </button>
          )}
          {onDismiss && (
            <button onClick={onDismiss} className="dismiss-button">
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
