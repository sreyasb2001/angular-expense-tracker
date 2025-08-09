import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../expense.service';
import { Expense } from '../expense.model';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  expenses: Expense[] = [];

  // Pie Chart
  pieChartData: ChartData<'pie', number[], string> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: [] }]
  };
  pieChartType: 'pie' = 'pie';
  pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top',
        labels: { color: 'white'
        }
       },
      title: { display: true, text: 'Spending by Category', color: 'white',
      font: { size:22, weight: 'bold', family: 'Arial'}
       }
    }
  };

  // Line Chart
  lineChartData: ChartData<'line', number[], string> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Expenses Over Time',
        borderColor: '#42A5F5',  // light blue line
        backgroundColor: 'rgba(66,165,245,0.2)', // fill under the line
        pointBackgroundColor: '#ffffff',
        pointBorderColor: '#42A5F5',
        tension: 0.4,
        fill: true
      }
    ]
  };
  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top',
        labels: { color: 'white'
        }
       },
      title: { display: true, text: 'Expenses Over Time', color: 'white',
      font: { size: 15, weight: 'bold', family: 'Arial'}
      }
    }
  };

  constructor(private expenseService: ExpenseService) {}

  ngOnInit() {
    this.expenseService.getExpenses().subscribe((expenses) => {
      this.expenses = expenses;
      this.preparePieChartData();
      this.prepareLineChartData();
    });
  }

  preparePieChartData() {
    const categoryTotals: { [key: string]: number } = {};

    this.expenses.forEach(expense => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });

    this.pieChartData = {
      labels: Object.keys(categoryTotals),
      datasets: [{
        data: Object.values(categoryTotals),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#6C5CE7', '#00CEC9', '#FAB1A0']
      }]
    };
  }

  prepareLineChartData() {
    const dateTotals: { [key: string]: number } = {};

    this.expenses.forEach(expense => {
      const date = new Date(expense.date).toLocaleDateString(); // format as "dd/mm/yyyy"
      dateTotals[date] = (dateTotals[date] || 0) + expense.amount;
    });

    const sortedDates = Object.keys(dateTotals).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime()
    );

    this.lineChartData = {
      labels: sortedDates,
      datasets: [
        {
          data: sortedDates.map(date => dateTotals[date]),
          label: 'Expenses Over Time',
          fill: false,
          borderColor: '#42A5F5',
          tension: 0.4
        }
      ]
    };
  }
}