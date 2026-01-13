import React from 'react';
import { Expense, ExpenseType } from '../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DollarSign, CreditCard, CalendarClock } from 'lucide-react';

interface DashboardStatsProps {
  expenses: Expense[];
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ expenses }) => {
  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);
  const monthlySubscriptions = expenses
    .filter(e => e.type === ExpenseType.SUBSCRIPTION)
    .reduce((sum, item) => sum + item.amount, 0);
  
  // Group by Category for Chart
  const categoryData = expenses.reduce((acc, curr) => {
    const found = acc.find(item => item.name === curr.category);
    if (found) {
      found.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
      {/* Stats Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-500 mb-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-500">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold">Total Expenses</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-500 mb-2">
            <div className="p-2 bg-pink-50 rounded-lg text-pink-500">
              <CalendarClock className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold">Subscriptions</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">${monthlySubscriptions.toFixed(2)}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-500 mb-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-500">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold">Items Tracked</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{expenses.length}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[250px]">
        <h4 className="text-sm font-bold text-gray-500 mb-4 w-full text-left">Spending by Category</h4>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-gray-300 text-sm">No data to display</div>
        )}
      </div>
    </div>
  );
};
