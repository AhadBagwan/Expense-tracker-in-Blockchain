
import React from "react";
import { Expense, getCategoryById, formatCurrency, getExpensesByCategory } from "@/lib/expense-data";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

type ExpenseSummaryProps = {
  expenses: Expense[];
};

const ExpenseSummary = ({ expenses }: ExpenseSummaryProps) => {
  // Calculate total expenses
  const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);
  
  // Get expenses by category
  const expensesByCategory = getExpensesByCategory(expenses);
  
  // Prepare data for the pie chart
  const chartData = Object.entries(expensesByCategory).map(([categoryId, amount]) => {
    const category = getCategoryById(categoryId);
    return {
      name: category.name,
      value: amount,
      color: category.color,
    };
  });
  
  return (
    <div className="h-full flex flex-col">
      <div className="text-2xl font-bold mb-4">{formatCurrency(totalExpenses)}</div>
      
      {chartData.length > 0 ? (
        <div className="h-[180px] mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[180px] text-muted-foreground">
          No expense data available
        </div>
      )}
      
      <div className="space-y-2 mt-auto">
        {chartData.map((category) => (
          <div key={category.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span>{category.name}</span>
            </div>
            <span>{formatCurrency(category.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseSummary;
