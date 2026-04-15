import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ads-list',
  templateUrl: './ads-list.component.html',
  styleUrls: ['./ads-list.component.scss'],
  standalone: false
})
export class AdsListComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  adsList = [
    { id: 1, title: 'iPhone 14 Special Offer', price: '$899', category: 'High-Tech', status: 'Active', views: 450, likes: 32 },
    { id: 2, title: 'Appartement à Louer - Tunis', price: '1200 DT', category: 'Immobilier', status: 'Blocked', views: 120, likes: 5 },
    { id: 3, title: 'Vente Table en bois', price: '250 DT', category: 'Maison', status: 'Disabled', views: 89, likes: 12 }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'E-commerce' },
      { label: 'Mes Annonces', active: true }
    ];
  }

}
