import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bg =
    type === 'success'
      ? 'bg-success'
      : type === 'error'
      ? 'bg-danger'
      : 'bg-secondary';

  return (
    <div
      className={`toast show text-white ${bg}`}
      role="alert"
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        minWidth: '250px',
        zIndex: 1055,
      }}
    >
      <div className="toast-body d-flex justify-content-between align-items-center">
        <span>{message}</span>
        <button className="btn-close btn-close-white" onClick={onClose}></button>
      </div>
    </div>
  );
}
