import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    type: 'success' | 'error' | 'info';
    onClose: () => void;
    duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColor = {
        success: 'bg-gradient-to-r from-red-600 to-red-700 border-red-500',
        error: 'bg-gradient-to-r from-red-800 to-red-900 border-red-700',
        info: 'bg-gradient-to-r from-yellow-600 to-yellow-700 border-yellow-500'
    }[type];

    const icon = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    }[type];

    return (
        <div className={`fixed top-4 right-4 ${bgColor} border-2 text-white px-6 py-4 rounded-lg shadow-2xl z-50 animate-slide-in flex items-center gap-3 max-w-md`}>
            <span className="text-2xl">{icon}</span>
            <p className="flex-1">{message}</p>
            <button 
                onClick={onClose}
                className="text-white hover:text-gray-300 font-bold text-xl"
            >
                ×
            </button>
        </div>
    );
};

export default Toast;
