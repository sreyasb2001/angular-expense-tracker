import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../expense.service';
import { Expense } from '../expense.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-expense-list',
  templateUrl: './expense-list.component.html',
  styleUrls: ['./expense-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];
  monthlyIncome: number = 0;

  // Edit variables
  editingExpenseId: string | null = null;
  editAmount: number = 0;
  editCategory: string = '';
  editDescription: string = '';
  editDate: string = ''; // string for <input type="date">

  constructor(private expenseService: ExpenseService) {}

  ngOnInit() {
    this.fetchExpenses();
    this.monthlyIncome = Number(localStorage.getItem('monthlyIncome')) || 0;
  }

  fetchExpenses() {
    this.expenseService.getExpenses().subscribe((expenses) => {
      this.expenses = expenses;
    });
  }

  // Add new expense
  addExpense() {
    const newExpense: Expense = {
      amount: this.editAmount,
      category: this.editCategory,
      description: this.editDescription,
      date: new Date(this.editDate), // Convert string to Date
    };

    console.log('🚀 Sending to backend:', JSON.stringify(newExpense, null, 2));

    this.expenseService.addExpense(newExpense).subscribe({
      next: () => {
        this.fetchExpenses();
        this.cancelEdit(); // Reset form
      },
      error: (err) => {
        console.error('❌ Failed to add expense:', err.error || err.message || err);
        alert('❌ Add failed. Check the console for exact error from backend.');
      }
    });
  }

  // Start Edit
  startEdit(expense: Expense) {
    this.editingExpenseId = expense._id || null;
    this.editAmount = expense.amount;
    this.editCategory = expense.category;
    this.editDescription = expense.description || '';
    this.editDate = this.formatDateForInput(expense.date); // Convert to yyyy-MM-dd
  }

  // Save Edited Expense
  saveEdit() {
    if (!this.editingExpenseId) return;

    const updatedExpense: Expense = {
      _id: this.editingExpenseId,
      amount: this.editAmount,
      category: this.editCategory,
      description: this.editDescription,
      date: new Date(this.editDate), // Convert string to Date
    };

    this.expenseService.updateExpense(updatedExpense).subscribe(() => {
      this.fetchExpenses();
      this.cancelEdit();
    });
  }

  cancelEdit() {
    this.editingExpenseId = null;
    this.editAmount = 0;
    this.editCategory = '';
    this.editDescription = '';
    this.editDate = '';
  }

  deleteExpense(id: string) {
    this.expenseService.deleteExpense(id).subscribe(() => {
      this.fetchExpenses();
    });
  }

  getTotalSpent(): number {
    return this.expenses.reduce((total, expense) => total + expense.amount, 0);
  }

  getRemainingBalance(): number {
    return this.monthlyIncome - this.getTotalSpent();
  }

  resetAll() {
    if (confirm('Are you sure you want to delete all expenses and reset income?')) {
      this.expenseService.clearAllExpenses().subscribe(() => {
        localStorage.removeItem('monthlyIncome');
        this.monthlyIncome = 0;
        this.fetchExpenses();
      });
    }
  }

  // ✅ Utility: Format Date to yyyy-MM-dd for input[type="date"]
  formatDateForInput(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }
}
