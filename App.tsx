import React, { useState, useEffect } from 'react';
import { Expense } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { DashboardStats } from './components/DashboardStats';
import { AIInsights } from './components/AIInsights';
import { LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('vibetrack_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vibetrack_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const updateExpense = (updated: Expense) => {
    setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900">VibeTrack</h1>
          </div>
          <div className="text-xs text-gray-500 font-medium hidden sm:block">
            Smart Finance Management
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto px-6 py-10 w-full">
        
        <AIInsights expenses={expenses} />

        <DashboardStats expenses={expenses} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-1">
            <ExpenseForm onAddExpense={addExpense} />
            
            {/* Helpful tip box */}
            <div className="bg-indigo-50 rounded-xl p-6 text-indigo-900 border border-indigo-100 hidden xl:block">
              <h4 className="font-bold mb-2">Pro Tip 💡</h4>
              <p className="text-sm opacity-80 leading-relaxed">
                Regularly reviewing your subscriptions can save you hundreds a year. 
                Use the AI Coach to find hidden savings!
              </p>
            </div>
          </div>
          
          <div className="xl:col-span-2">
            <ExpenseList 
              expenses={expenses} 
              onDelete={deleteExpense} 
              onUpdate={updateExpense} 
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm font-bold text-gray-400 tracking-wider uppercase">
            Cooked By Vibeaman
          </p>
          <p className="text-xs text-gray-300 mt-2">
            &copy; {new Date().getFullYear()} VibeTrack. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
