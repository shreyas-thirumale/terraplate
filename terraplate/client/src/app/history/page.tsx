'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface SavedSelection {
    items: any[];
    timestamp: string;
}

export default function History() {
    const [selections, setSelections] = useState<SavedSelection[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/user-selection')
            .then(res => res.json())
            .then(data => setSelections(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <main className="min-h-screen bg-black p-8 animate-swipe-up">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600 mx-auto mb-4"></div>
                    <p className="text-gray-300">Loading history...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-black p-8">
            <div className="max-w-4xl mx-auto animate-swipe-up">
                <div className="mb-8">
                    <Link 
                        href="/"
                        className="text-yellow-400 hover:text-yellow-300 font-semibold"
                    >
                        ← Back to Menu
                    </Link>
                </div>

                <header className="mb-8 text-center">
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 mb-2">
                        📊 Your History
                    </h1>
                    <p className="text-gray-300">View your saved daily logs</p>
                </header>

                {selections.length === 0 ? (
                    <div className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-lg p-12 text-center border border-red-900/50">
                        <div className="text-6xl mb-4">📭</div>
                        <p className="text-gray-300 text-lg">No saved logs yet</p>
                        <Link 
                            href="/"
                            className="inline-block mt-4 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-lg hover:from-red-700 hover:to-red-800"
                        >
                            Start Tracking
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {selections.map((selection, idx) => {
                            const totals = selection.items.reduce((acc, item) => ({
                                calories: acc.calories + (item.calories * item.quantity),
                                protein: acc.protein + (item.protein * item.quantity),
                                carbs: acc.carbs + (item.carbs * item.quantity),
                                fat: acc.fat + (item.fat * item.quantity),
                            }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

                            return (
                                <div key={idx} className="bg-gradient-to-br from-red-950 to-black rounded-xl shadow-lg p-6 border border-red-900/50">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-white">
                                            Log #{selections.length - idx}
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            {new Date(selection.timestamp).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-4 gap-4 mb-4">
                                        <div className="bg-yellow-900/30 p-3 rounded-lg text-center border border-yellow-700/30">
                                            <p className="text-xs text-gray-400">Calories</p>
                                            <p className="text-xl font-bold text-yellow-400">
                                                {totals.calories.toFixed(0)}
                                            </p>
                                        </div>
                                        <div className="bg-white/10 p-3 rounded-lg text-center border border-white/20">
                                            <p className="text-xs text-gray-400">Protein</p>
                                            <p className="text-xl font-bold text-white">
                                                {totals.protein.toFixed(1)}g
                                            </p>
                                        </div>
                                        <div className="bg-red-900/30 p-3 rounded-lg text-center border border-red-700/30">
                                            <p className="text-xs text-gray-400">Carbs</p>
                                            <p className="text-xl font-bold text-red-400">
                                                {totals.carbs.toFixed(1)}g
                                            </p>
                                        </div>
                                        <div className="bg-red-800/30 p-3 rounded-lg text-center border border-red-600/30">
                                            <p className="text-xs text-gray-400">Fat</p>
                                            <p className="text-xl font-bold text-red-500">
                                                {totals.fat.toFixed(1)}g
                                            </p>
                                        </div>
                                    </div>

                                    <details className="text-sm">
                                        <summary className="cursor-pointer text-yellow-400 hover:text-yellow-300 font-semibold">
                                            View Items ({selection.items.length})
                                        </summary>
                                        <ul className="mt-3 space-y-2">
                                            {selection.items.map((item, itemIdx) => (
                                                <li key={itemIdx} className="bg-black/30 p-2 rounded text-gray-300 border border-red-900/30">
                                                    {item.quantity}x {item.name}
                                                </li>
                                            ))}
                                        </ul>
                                    </details>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </main>
    );
}
