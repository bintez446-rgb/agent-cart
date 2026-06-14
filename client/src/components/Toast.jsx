import React from 'react';
import { useToast } from '../context/ToastContext';

export default function Toast() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`px-4 py-2 rounded-lg text-white text-sm flex items-center justify-between gap-3 ${
            toast.type === 'success'
              ? 'bg-green-500'
              : toast.type === 'error'
              ? 'bg-red-500'
              : 'bg-blue-500'
          }`}
        >
          <span>{toast.msg}</span>
          <button onClick={() => removeToast(toast.id)} className="text-lg leading-none">×</button>
        </div>
      ))}
    </div>
  );
}
