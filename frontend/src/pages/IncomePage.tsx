
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/expense-data";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Income, sampleIncomes, incomeCategories, getIncomesByCategory, getMonthlyTotalIncome } from "@/lib/income-data";
import { PlusCircle, TrendingUp, Calendar, Edit, X } from "lucide-react";
import { IncomeForm } from "@/components/IncomeForm";
import IncomeList from "@/components/IncomeList";
import { Badge } from "@/components/ui/badge";

const IncomePage = () => {
  const [incomes, setIncomes] = useState<Income[]>(sampleIncomes);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentIncome, setCurrentIncome] = useState<Income | null>(null);
  const { toast } = useToast();

  const handleAddIncome = (data: any) => {
    const newIncome: Income = {
      id: Date.now().toString(),
      source: data.source,
      amount: data.amount,
      category: data.category,
      date: data.date.toISOString().split('T')[0],
      isRecurring: data.isRecurring,
      frequency: data.isRecurring ? data.frequency : undefined,
    };
    
    setIncomes([...incomes, newIncome]);
    setIsAddDialogOpen(false);
    
    toast({
      title: "Income Added",
      description: `${newIncome.source} - ${formatCurrency(newIncome.amount)}`,
      duration: 3000,
    });
  };

  const handleEditIncome = (data: any) => {
    if (!currentIncome) return;
    
    const updatedIncome: Income = {
      ...currentIncome,
      source: data.source,
      amount: data.amount,
      category: data.category,
      date: data.date.toISOString().split('T')[0],
      isRecurring: data.isRecurring,
      frequency: data.isRecurring ? data.frequency : undefined,
    };
    
    setIncomes(incomes.map(income => 
      income.id === currentIncome.id ? updatedIncome : income
    ));
    
    setIsEditDialogOpen(false);
    setCurrentIncome(null);
    
    toast({
      title: "Income Updated",
      description: `${updatedIncome.source} - ${formatCurrency(updatedIncome.amount)}`,
      duration: 3000,
    });
  };

  const handleDeleteIncome = (id: string) => {
    setIncomes(incomes.filter(income => income.id !== id));
    
    toast({
      title: "Income Deleted",
      description: "Income entry has been removed",
      duration: 3000,
    });
  };

  const handleEditClick = (income: Income) => {
    setCurrentIncome(income);
    setIsEditDialogOpen(true);
  };

  // Calculate monthly recurring income
  const recurringIncome = incomes.filter(income => income.isRecurring);
  const oneTimeIncome = incomes.filter(income => !income.isRecurring);
  
  // Get income by category
  const incomeByCategory = getIncomesByCategory(incomes);
  const totalIncome = getMonthlyTotalIncome(incomes);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Income</h1>
          <p className="text-muted-foreground">
            Track and manage your income sources
          </p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Income
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Income</DialogTitle>
              <DialogDescription>
                Enter the details of your income source.
              </DialogDescription>
            </DialogHeader>
            <IncomeForm onSubmit={handleAddIncome} />
          </DialogContent>
        </Dialog>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit Income</DialogTitle>
              <DialogDescription>
                Update the details of your income source.
              </DialogDescription>
            </DialogHeader>
            {currentIncome && (
              <IncomeForm 
                onSubmit={handleEditIncome} 
                defaultValues={{
                  source: currentIncome.source,
                  amount: currentIncome.amount,
                  category: currentIncome.category,
                  date: currentIncome.date,
                  isRecurring: currentIncome.isRecurring,
                  frequency: currentIncome.frequency,
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Income</CardTitle>
            <CardDescription>All income sources</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totalIncome)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recurring Income</CardTitle>
            <CardDescription>Scheduled payments</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatCurrency(getMonthlyTotalIncome(recurringIncome))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>One-time Income</CardTitle>
            <CardDescription>Non-recurring payments</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatCurrency(getMonthlyTotalIncome(oneTimeIncome))}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Income</TabsTrigger>
          <TabsTrigger value="recurring">Recurring</TabsTrigger>
          <TabsTrigger value="one-time">One-time</TabsTrigger>
          <TabsTrigger value="by-category">By Category</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Income Sources</CardTitle>
              <CardDescription>Manage all your income sources</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeList 
                incomes={incomes} 
                onDelete={handleDeleteIncome}
                onEdit={handleEditClick}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="recurring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recurring Income</CardTitle>
              <CardDescription>Income that repeats regularly</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeList 
                incomes={recurringIncome}
                onDelete={handleDeleteIncome}
                onEdit={handleEditClick}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="one-time" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>One-time Income</CardTitle>
              <CardDescription>Non-recurring income sources</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeList 
                incomes={oneTimeIncome}
                onDelete={handleDeleteIncome}
                onEdit={handleEditClick}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="by-category" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Income by Category</CardTitle>
              <CardDescription>See how your income is distributed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {incomeCategories.map(category => {
                  const amount = incomeByCategory[category.id] || 0;
                  if (amount === 0) return null;
                  
                  const percentage = totalIncome > 0 ? (amount / totalIncome) * 100 : 0;
                  
                  return (
                    <div key={category.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(amount)}</div>
                          <div className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                      <div className="w-full bg-secondary h-2 rounded-full">
                        <div 
                          className="h-2 rounded-full transition-all" 
                          style={{ 
                            width: `${percentage}%`, 
                            backgroundColor: category.color 
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IncomePage;
