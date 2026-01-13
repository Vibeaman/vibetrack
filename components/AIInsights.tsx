import React, { useState } from 'react';
import { Expense } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

interface AIInsightsProps {
  expenses: Expense[];
}

export const AIInsights: React.FC<AIInsightsProps> = ({ expenses }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleGetInsights = async () => {
    setLoading(true);
    const result = await getFinancialAdvice(expenses);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          AI Financial Coach
        </h2>
        <button
          onClick={handleGetInsights}
          disabled={loading || expenses.length === 0}
          className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze Spending'}
        </button>
      </div>

      {advice ? (
        <div 
          className="bg-white/10 rounded-xl p-4 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: advice }}
        />
      ) : (
        <p className="text-indigo-100 text-sm opacity-80">
          Tap "Analyze Spending" to let Gemini review your subscriptions and expenses for money-saving opportunities.
        </p>
      )}
    </div>
  );
};
