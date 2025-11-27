import React from 'react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-gray-600 text-xl">Loading TerraPlate...</p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
