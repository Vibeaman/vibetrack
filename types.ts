export enum ExpenseType {
  SUBSCRIPTION = 'Subscription',
  ONE_TIME = 'One-time',
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  date: string; // Due date or Payment date
  category: string;
  type: ExpenseType;
  notificationSent?: boolean;
  emailToNotify?: string;
}

export interface ChartData {
  name: string;
  value: number;
}
