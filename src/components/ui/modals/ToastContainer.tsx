import React, { useEffect } from 'react';
import { useApp, Toast } from '../../../context/AppContext';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed top-24 right-6 z-[200] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={removeToast} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: Toast; onClose: (id: string) => void }> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000); // Auto-dismiss after 4 seconds

    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle size={18} className="text-[#D4AF37]" />;
      case 'error':
        return <AlertCircle size={18} className="text-red-400" />;
      case 'info':
      default:
        return <Info size={18} className="text-blue-300" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case 'success':
        return 'border-[#D4AF37]/30';
      case 'error':
        return 'border-red-500/20';
      case 'info':
      default:
        return 'border-blue-500/20';
    }
  };

  return (
    <div
      className={`glass-panel border ${getBorderColor()} p-4 rounded-[12px] flex items-center justify-between gap-4 pointer-events-auto shadow-2xl animate-fade`}
      style={{
        animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">{getIcon()}</div>
        <p className="text-[13px] text-white font-light tracking-wide">{toast.message}</p>
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="text-white/40 hover:text-white transition-colors flex-shrink-0"
      >
        <X size={15} />
      </button>
    </div>
  );
};

export default ToastContainer;
