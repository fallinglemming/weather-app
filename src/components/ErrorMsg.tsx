import React from 'react';

interface ErrorMsgProps {
  message: string;
  onClose: () => void;
}

export const ErrorMsg: React.FC<ErrorMsgProps> = ({ message, onClose }) => (
  <div className="error-banner">
    <span>⚠️ {message}</span>
    <button className="error-close" onClick={onClose}>×</button>
  </div>
);
