import React from 'react';

interface MacroDashboardProps {
    totals: {
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
    };
}

const MacroDashboard: React.FC<MacroDashboardProps> = ({ totals }) => {
    return (
        <div className="bg-gradient-to-br from-red-950 to-black text-white p-6 rounded-xl shadow-2xl border border-red-900/50">
            <h2 className="text-xl font-bold mb-4 text-center text-red-400">📊 Daily Macro Summary</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-black/50 backdrop-blur p-4 rounded-lg border border-yellow-500/30">
                    <p className="text-xs text-gray-400 uppercase mb-1">Calories</p>
                    <p className="text-3xl font-bold text-yellow-400">{totals.calories.toFixed(0)}</p>
                    <p className="text-xs text-gray-500 mt-1">kcal</p>
                </div>
                <div className="bg-black/50 backdrop-blur p-4 rounded-lg border border-white/20">
                    <p className="text-xs text-gray-400 uppercase mb-1">Protein</p>
                    <p className="text-3xl font-bold text-white">{totals.protein.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 mt-1">grams</p>
                </div>
                <div className="bg-black/50 backdrop-blur p-4 rounded-lg border border-red-500/30">
                    <p className="text-xs text-gray-400 uppercase mb-1">Carbs</p>
                    <p className="text-3xl font-bold text-red-400">{totals.carbs.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 mt-1">grams</p>
                </div>
                <div className="bg-black/50 backdrop-blur p-4 rounded-lg border border-red-600/30">
                    <p className="text-xs text-gray-400 uppercase mb-1">Fat</p>
                    <p className="text-3xl font-bold text-red-500">{totals.fat.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 mt-1">grams</p>
                </div>
            </div>
        </div>
    );
};

export default MacroDashboard;
