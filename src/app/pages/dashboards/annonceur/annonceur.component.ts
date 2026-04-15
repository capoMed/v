import { Component, OnInit } from '@angular/core';

interface StatItem {
  title: string;
  value: number;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-annonceur-dashboard',
  templateUrl: './annonceur.component.html',
  styleUrls: ['./annonceur.component.scss'],
  standalone: false
})
export class AnnonceurDashboardComponent implements OnInit {

  breadCrumbItems!: Array<{}>;

  statData: StatItem[] = [
    { title: 'Total Annonces', value: 124, icon: 'ri-advertisement-line', color: 'primary' },
    { title: 'Active Deals', value: 45, icon: 'ri-hand-coin-line', color: 'success' },
    { title: 'Total Vues', value: 12500, icon: 'ri-eye-line', color: 'info' },
    { title: 'Revenus', value: 8451, icon: 'ri-money-dollar-circle-line', color: 'warning' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Dashboards' },
      { label: 'Annonceur', active: true }
    ];
  }

}
