import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../expense.service';
import { Expense } from '../expense.model';


@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-expense.component.html',
  styleUrls: ['./add-expense.component.css']
})
export class AddExpenseComponent {
  amount: string = '';         // changed from number
  category = '';
  description = '';
  date = '';
  monthlyIncome: string = '';  // changed from number

  constructor(private expenseService: ExpenseService) {}

  saveIncome() {
    const income = Number(this.monthlyIncome);
    if (!isNaN(income)) {
      localStorage.setItem('monthlyIncome', income.toString());
      alert('Monthly income saved');
    } else {
      alert('Please enter a valid income');
    }
  }

  addExpense() {
    const amountNum = Number(this.amount);

    if (isNaN(amountNum) || !this.category || !this.date) {
      alert('Please fill in all required fields');
      return;
    }

    const newExpense: Expense = {
      //id: Date.now(),
      amount: amountNum,
      category: this.category,
      description: this.description,
      date: new Date(this.date)
    };
    console.log('🚀 Sending to backend:', newExpense); 
    this.expenseService.addExpense(newExpense).subscribe({
      next: () => {
    alert('Expense added');
    this.amount = '';// Clear form
    this.category = '';
    this.description = '';
    this.date = '';
      },
      error: (err) => alert('Failed to add expense')
    });
  }
}