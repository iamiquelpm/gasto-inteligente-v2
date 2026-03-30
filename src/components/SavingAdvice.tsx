import React, { useState } from 'react';
import { Expense } from '../types';
import { Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  expenses: Expense[];
  darkMode: boolean;
}

export function SavingAdvice({ expenses, darkMode }: Props) {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAdvice = async () => {
    if (expenses.length === 0) {
      setError("Empieza añadiendo un gasto para recibir tu primera recomendación.");
      return;
    }

    setLoading(true);
    setError(null);

    // Calculate category totals to find the highest one
    const totals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    const sortedCategories = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCategories[0][0];
    const topAmount = sortedCategories[0][1];

    const fallbackAdvice: Record<string, string> = {
      'Comida': 'Estás gastando bastante en comida; prueba a fijarte un límite semanal.',
      'Transporte': 'Revisa tus desplazamientos y compara opciones más económicas esta semana.',
      'Entretenimiento': 'Tus gastos en entretenimiento han subido; prueba a marcarte un tope semanal.',
      'Hogar': 'Revisa pequeños gastos del hogar; a menudo ahí también hay margen de ahorro.',
      'Salud': 'Controla tus gastos de salud y revisa si hay alternativas o compras agrupadas.',
      'Otros': 'Revisa tus gastos variados; suele haber pequeños importes que se pueden recortar.'
    };

    try {
      // Small artificial delay to ensure loading state is visible as requested
      await new Promise(resolve => setTimeout(resolve, 600));

      if (!process.env.GEMINI_API_KEY) {
        throw new Error("No API Key");
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const formatEuro = (val: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(val);

      const prompt = `Mi mayor gasto acumulado es en la categoría "${topCategory}" (${formatEuro(topAmount)}). 
Dame un único consejo de ahorro práctico, directo y amigable para reducir gastos específicamente en "${topCategory}".
REGLAS:
- Máximo 18 palabras.
- Usa exactamente el nombre de la categoría: "${topCategory}".
- No inventes categorías.
- Responde solo con el consejo en español.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAdvice(response.text || fallbackAdvice[topCategory] || fallbackAdvice['Otros']);
    } catch (err) {
      console.warn("Gemini API failed, using fallback advice:", err);
      // Always provide a valid advice if there are expenses
      setAdvice(fallbackAdvice[topCategory] || fallbackAdvice['Otros']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`p-6 rounded-2xl shadow-xl border mt-6 transition-all duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-[#1e293b] to-[#0f172a] border-slate-800' 
        : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100'
    }`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-lg font-semibold flex items-center gap-2 mb-1 ${darkMode ? 'text-white' : 'text-blue-900'}`}>
            <div className={`p-1.5 rounded-lg border ${darkMode ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue-100 border-blue-200'}`}>
              <Sparkles size={18} className={darkMode ? 'text-blue-400' : 'text-blue-600'} />
            </div>
            Tu recomendación para ahorrar
          </h2>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-blue-700'}`}>
            Basado en tus gastos recientes.
          </p>
        </div>
        <button
          onClick={getAdvice}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white px-5 py-2.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto shadow-lg shadow-blue-900/20 active:scale-[0.98]"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
          {loading ? 'Analizando...' : 'Ver recomendación'}
        </button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className={`p-4 rounded-xl text-sm border flex flex-col sm:flex-row items-center justify-between gap-3 ${
              darkMode 
                ? 'bg-slate-800/50 text-slate-300 border-slate-700' 
                : 'bg-blue-100/50 text-blue-800 border-blue-200'
            }`}>
              <span>{error}</span>
              <button 
                onClick={() => {
                  const form = document.getElementById('expense-form');
                  form?.scrollIntoView({ behavior: 'smooth' });
                  form?.querySelector('input')?.focus();
                }}
                className={`font-bold underline underline-offset-4 transition-colors whitespace-nowrap ${
                  darkMode ? 'text-blue-400 hover:text-blue-300 decoration-blue-500/30' : 'text-blue-700 hover:text-blue-900 decoration-blue-400'
                }`}
              >
                Añadir gasto
              </button>
            </div>
          </motion.div>
        )}

        {advice && !error && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
            className="overflow-hidden"
          >
            <div className={`p-5 rounded-xl shadow-inner border leading-relaxed italic ${
              darkMode 
                ? 'bg-[#0f172a]/50 text-slate-200 border-slate-800' 
                : 'bg-white text-blue-900 border-blue-100/50'
            }`}>
              {advice}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
