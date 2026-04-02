
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartBar, ChartPie, Download, FileBarChart } from "lucide-react";
import { sampleExpenses } from "@/lib/expense-data";
import ExpenseSummary from "@/components/ExpenseSummary";
import ExpenseBarChart from "@/components/ExpenseBarChart";

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            View detailed financial reports and analysis
          </p>
        </div>
        
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Reports
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Monthly Expense Breakdown</CardTitle>
                <CardDescription>View your spending by category</CardDescription>
              </div>
              <ChartPie className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <ExpenseSummary expenses={sampleExpenses} />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Monthly Trend</CardTitle>
                <CardDescription>Your expense trend over time</CardDescription>
              </div>
              <ChartBar className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ExpenseBarChart />
          </CardContent>
        </Card>
      </div>
      
      <Card className="shadow-sm">
        <CardHeader className="border-b pb-4">
          <div className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Detailed Analysis</CardTitle>
              <CardDescription>Advanced reports and insights</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              <FileBarChart className="h-4 w-4 mr-2" />
              View Full Report
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="rounded-full w-2 h-2 bg-primary"></div>
                <div className="text-sm font-medium text-muted-foreground">Top Category</div>
              </div>
              <div className="text-2xl font-bold">Food</div>
              <div className="mt-2 text-xs text-muted-foreground">32% of total expenses</div>
            </div>
            
            <div className="rounded-lg border p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="rounded-full w-2 h-2 bg-primary"></div>
                <div className="text-sm font-medium text-muted-foreground">Largest Expense</div>
              </div>
              <div className="text-2xl font-bold">$1,200</div>
              <div className="mt-2 text-xs text-muted-foreground">Rent payment (04/01)</div>
            </div>
            
            <div className="rounded-lg border p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="rounded-full w-2 h-2 bg-primary"></div>
                <div className="text-sm font-medium text-muted-foreground">Daily Average</div>
              </div>
              <div className="text-2xl font-bold">$46.80</div>
              <div className="mt-2 text-xs text-muted-foreground">Based on monthly data</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsPage;
