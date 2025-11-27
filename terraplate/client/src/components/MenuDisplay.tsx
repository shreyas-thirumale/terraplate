import React, { useState } from 'react';
import { MenuData, FoodItem } from '../types';

interface MenuDisplayProps {
    menu: MenuData | null;
    onAdd: (item: FoodItem, quantity: number) => void;
    loading: boolean;
}

const MenuDisplay: React.FC<MenuDisplayProps> = ({ menu, onAdd, loading }) => {
    const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
    const [searchTerm, setSearchTerm] = useState('');

    if (loading) {
        return (
            <div className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-lg p-12 text-center border border-red-900/50">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600 mx-auto mb-4"></div>
                <p className="text-gray-300 text-lg">Loading today's menu...</p>
            </div>
        );
    }

    if (!menu) {
        return (
            <div className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-lg p-12 text-center border border-red-900/50">
                <p className="text-red-400 text-lg">❌ Failed to load menu. Please try again later.</p>
            </div>
        );
    }

    const handleQuantityChange = (id: number, value: number) => {
        setQuantities(prev => ({ ...prev, [id]: value }));
    };

    const handleAdd = (item: FoodItem) => {
        const quantity = quantities[item.id] || 1;
        onAdd(item, quantity);
    };

    const filterItems = (items: FoodItem[]) => {
        if (!searchTerm) return items;
        return items.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const mealEmojis: { [key: string]: string } = {
        'Breakfast': '🌅',
        'Lunch': '☀️',
        'Dinner': '🌙'
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-lg p-6 border border-red-900/50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <h2 className="text-2xl font-bold text-white">
                        📅 Today's Menu <span className="text-red-400">({menu.date})</span>
                    </h2>
                    <input
                        type="text"
                        placeholder="🔍 Search items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 bg-black/50 border border-red-900/50 text-white rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none placeholder-gray-500"
                    />
                </div>
            </div>

            {Object.entries(menu.meals).map(([mealName, items]) => {
                const filteredItems = filterItems(items);
                if (filteredItems.length === 0 && searchTerm) return null;

                return (
                    <div key={mealName} className="bg-gradient-to-br from-red-950 to-black shadow-xl rounded-xl p-6 border border-red-900/50">
                        <h3 className="text-2xl font-bold mb-4 text-red-400 border-b-2 border-red-900 pb-2 flex items-center gap-2">
                            <span>{mealEmojis[mealName]}</span>
                            {mealName}
                            <span className="text-sm font-normal text-gray-400 ml-2">
                                ({filteredItems.length} items)
                            </span>
                        </h3>
                        {filteredItems.length === 0 ? (
                            <p className="text-gray-400 text-center py-8">No items available</p>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2">
                                {filteredItems.map(item => (
                                    <div 
                                        key={item.id} 
                                        className="border-2 border-red-900/50 bg-black/30 rounded-lg p-4 flex flex-col justify-between hover:shadow-lg hover:border-red-600 transition-all"
                                    >
                                        <div>
                                            <h4 className="font-bold text-lg text-white mb-1">{item.name}</h4>
                                            <p className="text-sm text-gray-400 mb-3">📏 {item.serving_size}</p>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div className="bg-yellow-900/30 p-2 rounded border border-yellow-700/30">
                                                    <span className="text-yellow-400 font-semibold">🔥 {item.calories}</span>
                                                    <span className="text-gray-500 text-xs ml-1">cal</span>
                                                </div>
                                                <div className="bg-white/10 p-2 rounded border border-white/20">
                                                    <span className="text-white font-semibold">💪 {item.protein}g</span>
                                                    <span className="text-gray-500 text-xs ml-1">protein</span>
                                                </div>
                                                <div className="bg-red-900/30 p-2 rounded border border-red-700/30">
                                                    <span className="text-red-400 font-semibold">🍞 {item.carbs}g</span>
                                                    <span className="text-gray-500 text-xs ml-1">carbs</span>
                                                </div>
                                                <div className="bg-red-800/30 p-2 rounded border border-red-600/30">
                                                    <span className="text-red-500 font-semibold">🥑 {item.fat}g</span>
                                                    <span className="text-gray-500 text-xs ml-1">fat</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center gap-2">
                                            <input
                                                type="number"
                                                min="0.5"
                                                step="0.5"
                                                value={quantities[item.id] || 1}
                                                onChange={(e) => handleQuantityChange(item.id, parseFloat(e.target.value))}
                                                className="w-20 border-2 border-red-900/50 bg-black/50 text-white rounded-lg px-3 py-2 text-center font-semibold focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                                            />
                                            <button
                                                onClick={() => handleAdd(item)}
                                                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all shadow-md"
                                            >
                                                ➕ Add
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default MenuDisplay;
