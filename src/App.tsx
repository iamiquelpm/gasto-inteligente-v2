import React, { useState, useEffect } from 'react';
import { Expense } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { SavingAdvice } from './components/SavingAdvice';
import { Logo } from './components/Logo';
import { Sun, Moon } from 'lucide-react';
import { formatCurrency } from './utils';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleAddExpense = (newExpense: Omit<Expense, 'id' | 'date'>) => {
    const expense: Expense = {
      ...newExpense,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setExpenses([expense, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className={`min-h-screen transition-colors duration-300 pb-12 font-sans ${darkMode ? 'bg-[#0f172a] text-slate-100' : 'bg-[#f8fafc] text-gray-900'}`}>
      <header className={`sticky top-0 z-10 border-b backdrop-blur-md transition-colors duration-300 ${darkMode ? 'bg-[#1e293b]/80 border-slate-800' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={38} />
            <div>
              <h1 className={`text-lg font-bold tracking-tight leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>GastoInteligente</h1>
              <p className={`text-[10px] font-medium leading-none mt-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                Controla tus gastos. Ahorra mejor.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 pr-6 border-r border-slate-800/50 dark:border-slate-800/50">
              <span className={`text-[10px] tracking-widest font-bold ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>Tema</span>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-xl transition-all active:scale-95 ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            <div className="text-right">
              <p className={`text-[10px] uppercase tracking-widest font-bold mb-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Total Gastado</p>
              <p className={`text-xl font-black leading-none ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{formatCurrency(totalExpenses)}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-8 space-y-6">
        <ExpenseForm onAdd={handleAddExpense} darkMode={darkMode} />
        <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} darkMode={darkMode} />
        {expenses.length > 0 && <SavingAdvice expenses={expenses} darkMode={darkMode} />}
      </main>
    </div>
  );
}
