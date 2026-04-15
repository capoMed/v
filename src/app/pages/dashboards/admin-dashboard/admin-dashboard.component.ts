import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
  standalone: false
})
export class AdminDashboardComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  totalViews: number = 852400;
  totalPurchases: number = 24150;
  totalAds: number = 1520;
  totalDeals: number = 345;

  num: number = 0;
  option = {
    startVal: this.num,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };

  lastAds = [
    { title: 'Appartement vue sur mer', user: 'Ali Ben Ammar', date: '15 Oct, 2023', status: 'Actif' },
    { title: 'Mercedes Benz Classe C', user: 'Sami Trabelsi', date: '14 Oct, 2023', status: 'Actif' },
    { title: 'PC Gamer RTX 4070', user: 'Mohamed Salah', date: '12 Oct, 2023', status: 'En Attente' }
  ];

  bestAnnonces = [
    { title: 'iPhone 14 Pro Max 256GB', views: 45000, likes: 2100, conversions: '45%' },
    { title: 'Abonnement Salle de Sport VIP', views: 32400, likes: 1850, conversions: '32%' },
    { title: 'Séjour Hôtel 5★ Hammamet', views: 28000, likes: 1200, conversions: '28%' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Admin' },
      { label: 'Accueil Stat', active: true }
    ];
  }
}
