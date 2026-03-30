import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Expense } from '../types';

interface Props {
  onAdd: (expense: Omit<Expense, 'id' | 'date'>) => void;
  darkMode: boolean;
}

const CATEGORIES = ['Comida', 'Transporte', 'Entretenimiento', 'Hogar', 'Salud', 'Otros'];

export function ExpenseForm({ onAdd, darkMode }: Props) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ amount?: string; category?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { amount?: string; category?: string } = {};

    // Normalize amount: replace comma with dot for parsing
    const normalizedAmount = amount.replace(',', '.');

    if (!amount || isNaN(Number(normalizedAmount)) || Number(normalizedAmount) <= 0) {
      newErrors.amount = "Introduce una cantidad válida";
    }
    if (!category) {
      newErrors.category = "Selecciona una categoría";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onAdd({
      amount: Number(normalizedAmount),
      category,
      description: description.trim() || 'Sin descripción'
    });
    
    setAmount('');
    setCategory('');
    setDescription('');
    setErrors({});
  };

  return (
    <form 
      id="expense-form" 
      onSubmit={handleSubmit} 
      noValidate 
      className={`p-6 rounded-2xl shadow-xl border transition-all duration-300 ${darkMode ? 'bg-[#1e293b] border-slate-800' : 'bg-white border-gray-100'}`}
    >
      <h2 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Nuevo gasto</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex flex-col">
          <label className={`block text-sm font-semibold mb-1 ${darkMode ? 'text-slate-400' : 'text-gray-700'}`}>Cantidad (€)</label>
          <input 
            type="text" 
            inputMode="decimal"
            value={amount}
            onChange={(e) => {
              // Allow only numbers, one dot or one comma
              const val = e.target.value.replace(/[^0-9.,]/g, '');
              // Prevent multiple separators
              const parts = val.split(/[.,]/);
              if (parts.length <= 2) {
                setAmount(val);
              }
              if (errors.amount) setErrors(prev => ({ ...prev, amount: undefined }));
            }}
            className={`w-full p-2.5 border rounded-lg outline-none transition-all ${
              darkMode 
                ? `bg-[#0f172a] text-white ${errors.amount ? 'border-slate-600' : 'border-slate-700 focus:ring-blue-500/20 focus:border-blue-500'}` 
                : `bg-white text-gray-900 ${errors.amount ? 'border-gray-400' : 'border-gray-300 focus:ring-blue-500/20 focus:border-blue-500'}`
            }`}
            placeholder="0,00"
          />
          {errors.amount && <span className={`text-[11px] mt-1 ml-0.5 font-medium italic ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{errors.amount}</span>}
        </div>
        <div className="flex flex-col">
          <label className={`block text-sm font-semibold mb-1 ${darkMode ? 'text-slate-400' : 'text-gray-700'}`}>Categoría</label>
          <select 
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (errors.category) setErrors(prev => ({ ...prev, category: undefined }));
            }}
            className={`w-full p-2.5 border rounded-lg outline-none transition-all appearance-none ${
              darkMode 
                ? `bg-[#0f172a] text-white ${errors.category ? 'border-slate-600' : 'border-slate-700 focus:ring-blue-500/20 focus:border-blue-500'}` 
                : `bg-white text-gray-900 ${errors.category ? 'border-gray-400' : 'border-gray-300 focus:ring-blue-500/20 focus:border-blue-500'}`
            }`}
          >
            <option value="" disabled className={darkMode ? 'bg-[#1e293b]' : ''}>Selecciona...</option>
            {CATEGORIES.map(c => <option key={c} value={c} className={darkMode ? 'bg-[#1e293b]' : ''}>{c}</option>)}
          </select>
          {errors.category && <span className={`text-[11px] mt-1 ml-0.5 font-medium italic ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{errors.category}</span>}
        </div>
        <div className="flex flex-col">
          <label className={`block text-sm font-semibold mb-1 ${darkMode ? 'text-slate-400' : 'text-gray-700'}`}>Descripción <span className={darkMode ? 'text-slate-500 font-normal' : 'text-gray-400 font-normal'}>(opcional)</span></label>
          <input 
            type="text" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`w-full p-2.5 border rounded-lg outline-none transition-all ${
              darkMode 
                ? 'bg-[#0f172a] border-slate-700 text-white focus:ring-blue-500/30 focus:border-blue-500' 
                : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-500/30 focus:border-blue-500'
            }`}
            placeholder="Ej. Cena con amigos"
          />
        </div>
      </div>
      <button 
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40"
      >
        <PlusCircle size={20} />
        Añadir gasto
      </button>
    </form>
  );
}
