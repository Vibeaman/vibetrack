import emailjs from '@emailjs/browser';
import { Expense } from '../types';

// Credentials provided by the user
const SERVICE_ID = 'service_024eyjg';
const TEMPLATE_ID = 'template_0bo0q48';
const PUBLIC_KEY = 'e-2xfNsfrYOE73Ac-';

export const sendNotificationEmail = async (expense: Expense, receiverName: string = 'User') => {
  try {
    const templateParams = {
      to_name: receiverName,
      to_email: expense.emailToNotify,
      expense_name: expense.name,
      amount: expense.amount,
      due_date: expense.date,
      message: `Your payment for ${expense.name} of $${expense.amount} is coming up on ${expense.date}.`,
    };

    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    console.log('Email sent successfully!', response.status, response.text);
    return true;
  } catch (err) {
    console.error('Failed to send email:', err);
    return false;
  }
};
