import React from 'react';
import { UserSelectionItem } from '../types';

interface SelectedItemsProps {
    items: UserSelectionItem[];
    onRemove: (index: number) => void;
    onSave: () => void;
    saving: boolean;
}

const SelectedItems: React.FC<SelectedItemsProps> = ({ items, onRemove, onSave, saving }) => {
    return (
        <div className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-xl p-6 sticky top-4 border border-red-900/50">
            <h2 className="text-2xl font-bold mb-4 text-red-400 border-b-2 border-red-900 pb-2">
                🛒 Selected Items
            </h2>
            
            {items.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-6xl mb-4">🍽️</div>
                    <p className="text-gray-400">No items selected yet</p>
                    <p className="text-sm text-gray-500 mt-2">Add items from the menu to track your macros</p>
                </div>
            ) : (
                <>
                    <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                        {items.map((item, index) => (
                            <div 
                                key={index} 
                                className="bg-black/30 rounded-lg p-3 border border-red-900/50 hover:border-red-600 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-white">{item.name}</h4>
                                        <p className="text-xs text-gray-400">
                                            {item.quantity}x {item.serving_size}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => onRemove(index)}
                                        className="text-red-500 hover:text-red-400 hover:bg-red-900/30 rounded-full p-1 transition-colors"
                                        title="Remove item"
                                    >
                                        ❌
                                    </button>
                                </div>
                                <div className="grid grid-cols-4 gap-1 text-xs">
                                    <div className="text-center bg-yellow-900/30 rounded p-1 border border-yellow-700/30">
                                        <div className="font-semibold text-yellow-400">
                                            {(item.calories * item.quantity).toFixed(0)}
                                        </div>
                                        <div className="text-gray-500">cal</div>
                                    </div>
                                    <div className="text-center bg-white/10 rounded p-1 border border-white/20">
                                        <div className="font-semibold text-white">
                                            {(item.protein * item.quantity).toFixed(1)}g
                                        </div>
                                        <div className="text-gray-500">pro</div>
                                    </div>
                                    <div className="text-center bg-red-900/30 rounded p-1 border border-red-700/30">
                                        <div className="font-semibold text-red-400">
                                            {(item.carbs * item.quantity).toFixed(1)}g
                                        </div>
                                        <div className="text-gray-500">carb</div>
                                    </div>
                                    <div className="text-center bg-red-800/30 rounded p-1 border border-red-600/30">
                                        <div className="font-semibold text-red-500">
                                            {(item.fat * item.quantity).toFixed(1)}g
                                        </div>
                                        <div className="text-gray-500">fat</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={onSave}
                        disabled={saving}
                        className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {saving ? '💾 Saving...' : '💾 Save Daily Log'}
                    </button>
                    <p className="text-center text-sm text-gray-400 mt-3">
                        {items.length} item{items.length !== 1 ? 's' : ''} selected
                    </p>
                </>
            )}
        </div>
    );
};

export default SelectedItems;
