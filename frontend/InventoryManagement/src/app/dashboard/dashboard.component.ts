import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { DashboardService } from '../services/dashboard.service';
import { IInventoryStatistics, IRecentOrders } from '../models/dashboard';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})

export class DashboardComponent implements OnInit, AfterViewInit {

  totalOrders ? : number;
  totalProducts ? : number;
  totalStocks ? : number;
  totalCustomers ? : number;

  recentOrders : IRecentOrders[] = [];
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pieCanvas') pieCanvas!: ElementRef<HTMLCanvasElement>;
  pieChart!: Chart;
  
  constructor(private service : DashboardService) {
   
  }

  ngOnInit(): void {
    this.onLoadInventoryStatistics();
    this.onLoadRecentOrders();

  }

  ngAfterViewInit(): void {
    this.loadTopCustomerData();
    this.loadPieChartData();
  }
  
  loadPieChartData() {
  this.service.topOrders().subscribe({
    next: (res) => {
      const productName = res.map(x => x.productName);
      const orderCount = res.map(x => x.orderCount);

      this.createPieChart(productName, orderCount);
    },
    error: err => console.error(err)
  });
}
  createPieChart(productName: string[], orderCount: number[]) 
  {
  if (this.pieChart) {
    this.pieChart.destroy();
  }

  this.pieChart = new Chart(this.pieCanvas.nativeElement, {
    type: 'pie',
    data: {
      labels: productName,
      datasets: [
        {
          data: orderCount,
          backgroundColor: [
            '#fbbf24', // Pending
            '#60a5fa', // Processing
            '#34d399'  // Completed
          ]
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}


  
  loadTopCustomerData()
  {
    this.service.topCustomer().subscribe({
      next : (res) =>
      {
        const customers = res.map(x => x.customerName);
        const orderCount = res.map(x => x.orderCount);
        
        this.createBarChart(customers, orderCount);
      }
    })
  }
  createBarChart(customers: string[], orderCount : number[]) {
    new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: customers,
        datasets: [
          {
            label: 'Customers',
            data: orderCount
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
    console.log('barchart');
  }

  onLoadInventoryStatistics()
  {
    this.service.inventoryStats().subscribe({
      next : (res) =>{
        this.totalOrders = res[0].totalOrders;
        this.totalProducts = res[0].totalProducts;
        this.totalStocks = res[0].totalStocks;
        this.totalCustomers = res[0].totalCustomers
      }
    });
  }

  onLoadRecentOrders()
  {
    this.service.recentOrders().subscribe({
      next : (res) =>{
        this.recentOrders = res;
      }
    });
  }

}
