import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Service1Service } from '../service1.service';
import { Service2Service } from '../service2.service';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrls: ['./userdashboard.component.css']
})
export class UserdashboardComponent implements OnInit, AfterViewInit {
  totalOrders: any;
  totalCartItems: any;
  orderChart: any;

  constructor(private o: Service2Service, private r: Service1Service) {}

  ngOnInit() {
    this.totalOrders = this.o.get();
    this.totalCartItems = this.r.getCartLength();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.createOrderPieChart();
    }, 500);
  }

  createOrderPieChart(): void {
    const canvas = document.getElementById('userOrderChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (this.orderChart) this.orderChart.destroy();

    this.orderChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['My Orders', 'Remaining Orders'],
        datasets: [{
          data: [this.totalOrders || 0, Math.max(0, 10 - (this.totalOrders || 0))],
          backgroundColor: ['#28a745', '#6c757d']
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
    if (this.orderChart) this.orderChart.destroy();
  }
}