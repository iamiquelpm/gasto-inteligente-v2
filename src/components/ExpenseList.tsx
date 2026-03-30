import React from 'react';
import { Expense } from '../types';
import { Trash2, Utensils, Car, Film, Home, Heart, Package } from 'lucide-react';
import { formatCurrency } from '../utils';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
  darkMode: boolean;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Comida': return <Utensils size={20} className="text-orange-500" />;
    case 'Transporte': return <Car size={20} className="text-blue-500" />;
    case 'Entretenimiento': return <Film size={20} className="text-purple-500" />;
    case 'Hogar': return <Home size={20} className="text-teal-500" />;
    case 'Salud': return <Heart size={20} className="text-red-500" />;
    default: return <Package size={20} className="text-gray-500" />;
  }
};

export function ExpenseList({ expenses, onDelete, darkMode }: Props) {
  if (expenses.length === 0) {
    return (
      <div className={`p-10 rounded-2xl shadow-xl border text-center transition-all duration-300 flex flex-col items-center gap-4 ${darkMode ? 'bg-[#1e293b] border-slate-800 text-slate-400' : 'bg-white border-gray-100 text-gray-500'}`}>
        <p className="max-w-xs mx-auto">Empieza añadiendo un gasto para recibir tu primera recomendación.</p>
        <button 
          onClick={() => {
            const form = document.getElementById('expense-form');
            form?.scrollIntoView({ behavior: 'smooth' });
            form?.querySelector('input')?.focus();
          }}
          className={`font-bold underline underline-offset-4 transition-colors ${
            darkMode ? 'text-blue-400 hover:text-blue-300 decoration-blue-500/30' : 'text-blue-700 hover:text-blue-900 decoration-blue-400'
          }`}
        >
          Añadir gasto
        </button>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl shadow-xl border overflow-hidden transition-all duration-300 ${darkMode ? 'bg-[#1e293b] border-slate-800' : 'bg-white border-gray-100'}`}>
      <div className={`p-4 border-b transition-colors duration-300 ${darkMode ? 'border-slate-800 bg-slate-800/30' : 'border-gray-100 bg-gray-50/50'}`}>
        <h2 className={`text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-slate-300' : 'text-gray-500'}`}>Tus gastos</h2>
      </div>
      <ul className={`divide-y transition-colors duration-300 ${darkMode ? 'divide-slate-800' : 'divide-gray-100'}`}>
        <AnimatePresence initial={false}>
          {expenses.map((expense) => (
            <motion.li 
              key={expense.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className={`p-4 flex items-center justify-between transition-colors group ${darkMode ? 'hover:bg-slate-800/50' : 'hover:bg-gray-50/80'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl transition-all duration-200 border group-hover:scale-110 ${
                  darkMode 
                    ? 'bg-[#0f172a] text-blue-400 border-slate-800' 
                    : 'bg-gray-100 text-blue-600 border-transparent'
                }`}>
                  {getCategoryIcon(expense.category)}
                </div>
                <div>
                  <p className={`font-semibold ${darkMode ? 'text-slate-100' : 'text-gray-800'}`}>{expense.description}</p>
                  <div className={`flex items-center gap-2 text-[11px] font-medium ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    <span className={`px-1.5 py-0.5 rounded ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-gray-100 text-gray-600'}`}>{expense.category}</span>
                    <span>•</span>
                    <span>{new Date(expense.date).toLocaleDateString('es-ES')}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`font-bold ${darkMode ? 'text-slate-100' : 'text-gray-900'}`}>{formatCurrency(expense.amount)}</span>
                <button 
                  onClick={() => onDelete(expense.id)}
                  className={`p-2.5 rounded-xl transition-all duration-200 ${
                    darkMode 
                      ? 'text-slate-500 opacity-40 hover:opacity-100 hover:bg-red-500/10 hover:text-red-400' 
                      : 'text-gray-400 opacity-50 hover:opacity-100 hover:bg-red-50 hover:text-red-600'
                  }`}
                  title="Eliminar gasto"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
