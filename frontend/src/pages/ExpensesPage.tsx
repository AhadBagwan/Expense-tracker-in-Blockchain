import React, { useState, useEffect } from "react";
import { Expense, sampleExpenses, categories } from "@/lib/expense-data";
import ExpenseList from "@/components/ExpenseList";
import { ExpenseForm } from "@/components/ExpenseForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, Plus, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

type Block = {
  index: number;
  timestamp: number;
  transactions: {
    UPI_ID: string;
    Amount: number;
    Category: string;
  };
  previous_hash: string;
  hash: string;
};

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState<Expense[]>(sampleExpenses);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [chain, setChain] = useState<Block[]>([]);

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter
      ? expense.category === categoryFilter
      : true;
    return matchesSearch && matchesCategory;
  });

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const fetchChain = async () => {
    try {
      const res = await fetch(`${API_URL}/chain`);
      const data = await res.json();
      setChain(data);
    } catch {
      toast({ title: "Error", description: "Could not load blockchain" });
    }
  };

  useEffect(() => {
    fetchChain();
  }, []);

  const handleAddExpense = async (data: any) => {
    const newExpense = {
      id: Date.now().toString(),
      description: data.description,
      amount: Number(data.amount),
      category: data.category,
      date: data.date,
    };

    setExpenses([newExpense, ...expenses]);
    setIsAddDialogOpen(false);

    try {
      await fetch(`${API_URL}/add_transaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UPI_ID: data.description,
          Amount: Number(data.amount),
          Category: data.category,
        }),
      });
      toast({ title: "Block added to blockchain" });
      fetchChain();
    } catch {
      toast({ title: "Blockchain Error", description: "Failed to sync with blockchain" });
    }
  };

  const handleEditExpense = (data: any) => {
    if (!editingExpense) return;

    setExpenses(
      expenses.map((expense) =>
        expense.id === editingExpense.id
          ? {
              ...expense,
              description: data.description,
              amount: Number(data.amount),
              category: data.category,
              date: data.date,
            }
          : expense
      )
    );

    setIsEditDialogOpen(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
    toast({
      title: "Expense deleted",
      description: "The expense has been removed",
    });
  };

  const openEditDialog = (expense: Expense) => {
    setEditingExpense(expense);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground">Manage and track your expenses</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Expense</DialogTitle>
              <DialogDescription>Enter the details of your expense here.</DialogDescription>
            </DialogHeader>
            <ExpenseForm onSubmit={handleAddExpense} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search expenses..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="w-full sm:w-[200px]">
          <Select
            value={categoryFilter || "all"}
            onValueChange={(value) => setCategoryFilter(value === "all" ? null : value)}
          >
            <SelectTrigger>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Filter by category" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <span>{category.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <ExpenseList
        expenses={sortedExpenses}
        onEdit={openEditDialog}
        onDelete={handleDeleteExpense}
      />

      {/* Blockchain Ledger */}
      <div className="space-y-4 mt-10">
        <h2 className="text-2xl font-bold">Blockchain Ledger</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chain.map((block) => (
            <div
              key={block.hash}
              className="bg-white/90 dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 transition-transform hover:scale-[1.02]"
            >
              <div className="mb-2 text-sm font-semibold text-blue-600">Block #{block.index}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Timestamp: {new Date(block.timestamp * 1000).toLocaleString()}
              </div>
              <div className="text-sm mb-1">
                <span className="font-semibold">UPI:</span> {block.transactions?.UPI_ID}
              </div>
              <div className="text-sm mb-1">
                <span className="font-semibold">Amount:</span> ₹{block.transactions?.Amount}
              </div>
              <div className="text-sm mb-2">
                <span className="font-semibold">Category:</span> {block.transactions?.Category}
              </div>
              <div className="text-xs text-muted-foreground break-words mb-1">
                <span className="font-semibold">Prev Hash:</span>{" "}
                <span className="block text-[10px] break-all">{block.previous_hash}</span>
              </div>
              <div className="text-xs text-muted-foreground break-words">
                <span className="font-semibold">Hash:</span>{" "}
                <span className="block text-[10px] break-all">{block.hash}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Expense</DialogTitle>
            <DialogDescription>Update the details of your expense.</DialogDescription>
          </DialogHeader>
          {editingExpense && (
            <ExpenseForm
              onSubmit={handleEditExpense}
              defaultValues={editingExpense}
              buttonText="Update Expense"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Empty State */}
      {sortedExpenses.length === 0 && (
        <div className="flex flex-col items-center justify-center text-center py-12">
          <div className="mb-4 rounded-full bg-primary/10 p-4">
            <Search className="h-8 w-8 text-primary" />
          </div>
          <h3 className="mb-2 text-lg font-semibold">No expenses found</h3>
          <p className="mb-6 text-muted-foreground">
            {searchTerm || categoryFilter
              ? "Try changing your search or filter criteria"
              : "Add your first expense to get started"}
          </p>
          {(searchTerm || categoryFilter) && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter(null);
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ExpensesPage;


