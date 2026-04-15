import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-orders',
  templateUrl: './user-orders.component.html',
  styleUrls: ['./user-orders.component.scss'],
  standalone: false
})
export class UserOrdersComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  activeTab: string = 'purchases'; // purchases or sales

  purchases = [
    { id: '#BD-1001', date: '2024-04-10', item: 'Nike Air Max', price: '450 DT', status: 'Livré' },
    { id: '#BD-1002', date: '2024-04-12', item: 'Samsung S23', price: '2800 DT', status: 'En transport' }
  ];

  sales = [
    { id: '#BD-5005', date: '2024-04-11', client: 'Ahmed Ali', total: '120 DT', status: 'En attente' }
  ];

  constructor() { }

  ngOnInit(): void {
    const path = window.location.pathname;
    this.activeTab = path.includes('sales') ? 'sales' : 'purchases';

    this.breadCrumbItems = [
      { label: 'Ecommerce' },
      { label: this.activeTab === 'purchases' ? 'Mes Achats' : 'Mes Ventes', active: true }
    ];
  }

  changeTab(tab: string) {
    this.activeTab = tab;
  }

}
