import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chart } from 'chart.js/auto';
import { ListService } from '../list.service';
import { Service2Service } from '../service2.service';
import { Service1Service } from '../service1.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit {
  totalProducts = 0;
  activeProducts = 0;
  inactiveProducts = 0;
  totalCartItems = 0;
  totalOrders = 0;
  activeInactiveChart: any;
  orderChart: any;
  ordersChart: any;

  constructor(
    private r: ListService, 
    private o: Service2Service,
    private res: Service1Service
  ) {}

  ngOnInit(): void {
    this.r.getProducts().subscribe(products => {
      this.totalProducts = products.length;
      this.activeProducts = products.filter(p => p.productStatus === 'Active').length;
      this.inactiveProducts = products.filter(p => p.productStatus === 'Inactive').length;
      this.totalCartItems = this.res.getCartLength() || 0;
      this.totalOrders = this.o.getAll() || 0;
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.createActiveInactiveChart();
      this.createOrderPieChart();
      this.createOrdersPieChart();
    }, 500);
  }

  createActiveInactiveChart(): void {
    const canvas = document.getElementById('activeInactiveChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (this.activeInactiveChart) this.activeInactiveChart.destroy();

    this.activeInactiveChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Active Products', 'Inactive Products'],
        datasets: [{
          data: [this.activeProducts, this.inactiveProducts],
          backgroundColor: ['#28a745', '#dc3545']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' }
        }
      }
    });
  }

  createOrderPieChart(): void {
    const canvas = document.getElementById('orderPieChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (this.orderChart) this.orderChart.destroy();

    this.orderChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Cart Items', 'Available Products'],
        datasets: [{
          data: [this.totalCartItems, this.totalProducts - this.totalCartItems],
          backgroundColor: ['#007bff', '#6c757d']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' }
        }
      }
    });
  }

  createOrdersPieChart(): void {
    const canvas = document.getElementById('ordersPieChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (this.ordersChart) this.ordersChart.destroy();

    this.ordersChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Completed Orders', 'Pending Orders'],
        datasets: [{
          data: [this.totalOrders, Math.max(0, 10 - this.totalOrders)],
          backgroundColor: ['#28a745', '#ffc107']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' }
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.activeInactiveChart) this.activeInactiveChart.destroy();
    if (this.orderChart) this.orderChart.destroy();
    if (this.ordersChart) this.ordersChart.destroy();
  }
}