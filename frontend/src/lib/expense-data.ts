
// Sample data for expenses
export type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
};

export type Category = {
  id: string;
  name: string;
  color: string;
};

export const categories: Category[] = [
  { id: "1", name: "Housing", color: "#8B5CF6" },
  { id: "2", name: "Food", color: "#F97316" },
  { id: "3", name: "Transportation", color: "#0EA5E9" },
  { id: "4", name: "Entertainment", color: "#D946EF" },
  { id: "5", name: "Healthcare", color: "#22C55E" },
  { id: "6", name: "Utilities", color: "#EAB308" },
  { id: "7", name: "Shopping", color: "#EC4899" },
  { id: "8", name: "Other", color: "#64748B" },
];

export const sampleExpenses: Expense[] = [
  {
    id: "1",
    description: "Rent payment",
    amount: 1200,
    category: "1",
    date: "2025-04-01"
  },
  {
    id: "2",
    description: "Grocery shopping",
    amount: 85.75,
    category: "2",
    date: "2025-04-05"
  },
  {
    id: "3",
    description: "Gas",
    amount: 45.50,
    category: "3",
    date: "2025-04-08"
  },
  {
    id: "4",
    description: "Movie tickets",
    amount: 25,
    category: "4",
    date: "2025-04-10"
  },
  {
    id: "5",
    description: "Doctor visit",
    amount: 30,
    category: "5",
    date: "2025-04-12"
  },
];

// Helper functions
export const getCategoryById = (id: string): Category => {
  return categories.find(category => category.id === id) || categories[7]; // Default to "Other"
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const getMonthlyTotal = (expenses: Expense[]): number => {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
};

export const getExpensesByCategory = (expenses: Expense[]): Record<string, number> => {
  return expenses.reduce((acc: Record<string, number>, expense) => {
    const categoryId = expense.category;
    acc[categoryId] = (acc[categoryId] || 0) + expense.amount;
    return acc;
  }, {});
};
