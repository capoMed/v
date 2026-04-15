import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shipping',
  templateUrl: './shipping.component.html',
  styleUrls: ['./shipping.component.scss'],
  standalone: false
})
export class ShippingComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  currentStep: number = 2; // 1: Order Placed, 2: Transport, 3: Delivered

  trackingHistory = [
    { date: '12 Avril', time: '10:30', status: 'Colis Transporté', location: 'Tunis Sorting Center', active: true },
    { date: '11 Avril', time: '15:20', status: 'Expédié', location: 'Warehouse El Ghazala', active: false },
    { date: '10 Avril', time: '09:00', status: 'Commande Confirmée', location: '-', active: false }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Ecommerce' },
      { label: 'Suivi Livraison', active: true }
    ];
  }

}
