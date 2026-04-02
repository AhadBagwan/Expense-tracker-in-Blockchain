
// Model for income data
export type Income = {
  id: string;
  source: string;
  amount: number;
  category: string;
  date: string;
  isRecurring: boolean;
  frequency?: "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly";
};

export type IncomeCategory = {
  id: string;
  name: string;
  color: string;
};

export const incomeCategories: IncomeCategory[] = [
  { id: "1", name: "Salary", color: "#22C55E" },
  { id: "2", name: "Freelance", color: "#0EA5E9" },
  { id: "3", name: "Investments", color: "#8B5CF6" },
  { id: "4", name: "Rental", color: "#F97316" },
  { id: "5", name: "Business", color: "#D946EF" },
  { id: "6", name: "Gifts", color: "#EAB308" },
  { id: "7", name: "Other", color: "#64748B" },
];

export const sampleIncomes: Income[] = [
  {
    id: "1",
    source: "Monthly Salary",
    amount: 3500,
    category: "1",
    date: "2025-04-01",
    isRecurring: true,
    frequency: "monthly",
  },
  {
    id: "2",
    source: "Freelance Project",
    amount: 1200,
    category: "2",
    date: "2025-04-10",
    isRecurring: false,
  },
  {
    id: "3",
    source: "Dividend Payment",
    amount: 300,
    category: "3",
    date: "2025-04-15",
    isRecurring: true,
    frequency: "quarterly",
  },
];

// Helper functions
export const getIncomeCategoryById = (id: string): IncomeCategory => {
  return incomeCategories.find(category => category.id === id) || incomeCategories[6]; // Default to "Other"
};

export const getMonthlyTotalIncome = (incomes: Income[]): number => {
  return incomes.reduce((total, income) => total + income.amount, 0);
};

export const getIncomesByCategory = (incomes: Income[]): Record<string, number> => {
  return incomes.reduce((acc: Record<string, number>, income) => {
    const categoryId = income.category;
    acc[categoryId] = (acc[categoryId] || 0) + income.amount;
    return acc;
  }, {});
};
