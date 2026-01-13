import React, { useEffect, useState } from 'react';
import { Expense, ExpenseType } from '../types';
import { Trash2, Calendar, Bell, CheckCircle, AlertCircle } from 'lucide-react';
import { sendNotificationEmail } from '../services/emailService';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onUpdate: (updated: Expense) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete, onUpdate }) => {
  const [notifyingId, setNotifyingId] = useState<string | null>(null);

  const calculateDaysLeft = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dateStr);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleNotify = async (expense: Expense) => {
    if (!expense.emailToNotify) {
      alert("Please add an email address to this expense to receive notifications.");
      return;
    }
    setNotifyingId(expense.id);
    const success = await sendNotificationEmail(expense);
    if (success) {
      onUpdate({ ...expense, notificationSent: true });
    } else {
      alert("Failed to send email. Check console/service configuration.");
    }
    setNotifyingId(null);
  };
  
  // Auto-check for approaching deadlines (within 3 days) on mount or expense change could go here,
  // but we will keep it manual or user-triggered for now to avoid spamming the API quota 
  // unless explicitly requested. 
  // However, I'll add a visual indicator for "Needs Action".

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">Your Subscriptions & Expenses</h3>
      </div>
      
      {expenses.length === 0 ? (
        <div className="p-8 text-center text-gray-400">
          <p>No expenses tracked yet. Add one above!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {expenses.map((expense) => {
                const daysLeft = calculateDaysLeft(expense.date);
                const isUrgent = daysLeft >= 0 && daysLeft <= 3;
                
                return (
                  <tr key={expense.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{expense.name}</div>
                      <div className="text-xs text-gray-400">{expense.category}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      ${expense.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-2 text-sm ${isUrgent ? 'text-rose-500 font-bold' : 'text-gray-600'}`}>
                        <Calendar className="w-4 h-4" />
                        {expense.date}
                        {isUrgent && <span className="text-xs bg-rose-100 px-2 py-0.5 rounded-full">Due soon</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        expense.type === ExpenseType.SUBSCRIPTION 
                          ? 'bg-purple-100 text-purple-600' 
                          : 'bg-blue-100 text-blue-600'
                      }`}>
                        {expense.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                       {expense.notificationSent ? (
                         <span title="Notification Sent" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600">
                           <CheckCircle className="w-5 h-5" />
                         </span>
                       ) : (
                         <span title="No notification sent" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-400">
                           <Bell className="w-4 h-4" />
                         </span>
                       )}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleNotify(expense)}
                        disabled={notifyingId === expense.id || !expense.emailToNotify}
                        className={`p-2 rounded-lg transition ${
                          !expense.emailToNotify 
                            ? 'text-gray-300 cursor-not-allowed' 
                            : 'text-indigo-500 hover:bg-indigo-50'
                        }`}
                        title="Send Reminder Email Now"
                      >
                        {notifyingId === expense.id ? (
                           <span className="w-4 h-4 block border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>
                        ) : (
                           <Bell className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => onDelete(expense.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
