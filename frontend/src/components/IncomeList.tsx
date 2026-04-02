
import React from "react";
import { Income, getIncomeCategoryById } from "@/lib/income-data";
import { formatCurrency } from "@/lib/expense-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { ArrowDownUp, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";

interface IncomeListProps {
  incomes: Income[];
  onDelete?: (id: string) => void;
  onEdit?: (income: Income) => void;
}

const IncomeList: React.FC<IncomeListProps> = ({ incomes, onDelete, onEdit }) => {
  return (
    <div className="space-y-2">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Source</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="hidden md:table-cell">Type</TableHead>
              {(onDelete || onEdit) && <TableHead>Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {incomes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={onDelete || onEdit ? 6 : 5} className="text-center py-8 text-muted-foreground">
                  No income entries found
                </TableCell>
              </TableRow>
            ) : (
              incomes.map((income) => {
                const category = getIncomeCategoryById(income.category);
                return (
                  <TableRow key={income.id}>
                    <TableCell className="font-medium">{income.source}</TableCell>
                    <TableCell>{formatCurrency(income.amount)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{category.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {format(new Date(income.date), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {income.isRecurring ? (
                        <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                          Recurring ({income.frequency})
                        </Badge>
                      ) : (
                        <Badge variant="outline">One-time</Badge>
                      )}
                    </TableCell>
                    {(onDelete || onEdit) && (
                      <TableCell>
                        <div className="flex gap-2">
                          {onEdit && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onEdit(income)}
                              className="h-8 w-8 p-0"
                            >
                              <ArrowDownUp className="h-4 w-4" />
                              <span className="sr-only">Edit</span>
                            </Button>
                          )}
                          {onDelete && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onDelete(income.id)}
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash className="h-4 w-4" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default IncomeList;
