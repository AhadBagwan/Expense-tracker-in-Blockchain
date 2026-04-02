
import React from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCurrency } from "@/lib/expense-data";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

// Sample data for the chart
const data = [
  { name: "Jan", amount: 1200 },
  { name: "Feb", amount: 1080 },
  { name: "Mar", amount: 1350 },
  { name: "Apr", amount: 1460 },
  { name: "May", amount: 1250 },
  { name: "Jun", amount: 1400 },
];

const config = {
  expenses: {
    label: "Expenses",
    theme: {
      light: "#8B5CF6",
      dark: "#8B5CF6",
    },
  },
};

const ExpenseBarChart = () => {
  return (
    <ChartContainer config={config} className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="name" 
            tickLine={false} 
            axisLine={false} 
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            tickFormatter={(value) => `$${value}`} 
            tickLine={false} 
            axisLine={false} 
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                    <div className="font-medium">{payload[0].payload.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {formatCurrency(Number(payload[0].value))}
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="amount" fill="var(--color-expenses)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default ExpenseBarChart;
