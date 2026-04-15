import { Component, OnInit } from '@angular/core';

interface StatItem {
  title: string;
  value: number;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-visiteur-dashboard',
  templateUrl: './visiteur.component.html',
  styleUrls: ['./visiteur.component.scss'],
  standalone: false
})
export class VisiteurDashboardComponent implements OnInit {

  breadCrumbItems!: Array<{}>;

  statData: StatItem[] = [
    { title: 'Mes Commandes', value: 5, icon: 'ri-bill-line', color: 'primary' },
    { title: 'Deals Favoris', value: 12, icon: 'ri-heart-line', color: 'danger' },
    { title: 'Points Fidélité', value: 850, icon: 'ri-medal-line', color: 'warning' },
    { title: 'Deals Dispo', value: 1200, icon: 'ri-shopping-bag-line', color: 'success' }
  ];

  recommendedDeals = [
    { title: 'iPhone 15 Pro Max', discount: '20%', price: '$999', image: 'https://img.freepik.com/free-photo/mockup-mobile-phone-with-blank-screen_23-2148911428.jpg' },
    { title: 'MacBook Air M2', discount: '15%', price: '$1099', image: 'https://img.freepik.com/free-photo/laptop-wooden-table_53876-13805.jpg' },
    { title: 'Sony WH-1000XM5', discount: '30%', price: '$279', image: 'https://img.freepik.com/free-photo/headphones-listening-music-black-background_23-2148102353.jpg' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Dashboards' },
      { label: 'Visiteur', active: true }
    ];
  }

}
