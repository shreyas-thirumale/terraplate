'use client';
import { useEffect, useState } from 'react';
import { getMenu, saveSelection } from '../services/api';
import { MenuData, FoodItem, UserSelectionItem } from '../types';
import MenuDisplay from '../components/MenuDisplay';
import MacroDashboard from '../components/MacroDashboard';
import SelectedItems from '../components/SelectedItems';
import Toast from '../components/Toast';

type ToastType = { message: string; type: 'success' | 'error' | 'info' } | null;

export default function Home() {
  const [menu, setMenu] = useState<MenuData | null>(null);
  const [selectedItems, setSelectedItems] = useState<UserSelectionItem[]>([]);
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastType>(null);

  useEffect(() => {
    getMenu()
      .then(setMenu)
      .catch((err) => {
        console.error(err);
        setToast({ message: 'Failed to load menu. Please check if the server is running.', type: 'error' });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = (item: FoodItem, quantity: number) => {
    const newItem = { ...item, quantity };
    setSelectedItems(prev => [...prev, newItem]);

    setTotals(prev => ({
      calories: prev.calories + item.calories * quantity,
      protein: prev.protein + item.protein * quantity,
      carbs: prev.carbs + item.carbs * quantity,
      fat: prev.fat + item.fat * quantity,
    }));

    setToast({ message: `Added ${quantity}x ${item.name}`, type: 'success' });
  };

  const handleRemove = (index: number) => {
    const item = selectedItems[index];
    setTotals(prev => ({
      calories: prev.calories - item.calories * item.quantity,
      protein: prev.protein - item.protein * item.quantity,
      carbs: prev.carbs - item.carbs * item.quantity,
      fat: prev.fat - item.fat * item.quantity,
    }));
    setSelectedItems(prev => prev.filter((_, i) => i !== index));
    setToast({ message: `Removed ${item.name}`, type: 'info' });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSelection({ items: selectedItems });
      setToast({ message: 'Daily log saved successfully!', type: 'success' });
      setSelectedItems([]);
      setTotals({ calories: 0, protein: 0, carbs: 0, fat: 0 });
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to save selection. Please try again.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-black p-4 md:p-8 font-sans">
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      
      <div className="max-w-7xl mx-auto animate-swipe-up">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 mb-2">
            🍽️ TerraPlate
          </h1>
          <p className="text-gray-300 text-base md:text-lg">Track your UMD dining hall macros with ease.</p>
          <a 
            href="/history" 
            className="inline-block mt-3 text-yellow-400 hover:text-yellow-300 font-semibold text-sm"
          >
            📊 View History
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6 animate-swipe-up-delay-1">
            <MacroDashboard totals={totals} />
            <MenuDisplay menu={menu} onAdd={handleAdd} loading={loading} />
          </div>

          <div className="lg:col-span-1 animate-swipe-up-delay-2">
            <SelectedItems 
              items={selectedItems} 
              onRemove={handleRemove}
              onSave={handleSave}
              saving={saving}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
