import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-premium', templateUrl: './admin-premium.component.html', styleUrls: ['./admin-premium.component.scss'], standalone: false })
export class AdminPremiumComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion Premium', active: true }];
  searchTerm = ''; planFilter = 'all';
  accounts = [
    { id: 1, utilisateur: 'Ali Ben Ammar', email: 'ali@bigdeals.com', plan: 'PRO', debut: '2024-01-01', fin: '2024-12-31', active: true },
    { id: 2, utilisateur: 'Fatma Khaled', email: 'fatma@bigdeals.com', plan: 'Premium', debut: '2024-02-15', fin: '2024-08-15', active: true },
    { id: 3, utilisateur: 'Leila Bouaziz', email: 'leila@bigdeals.com', plan: 'PRO', debut: '2024-03-01', fin: '2025-02-28', active: true },
    { id: 4, utilisateur: 'Omar Slimani', email: 'omar@bigdeals.com', plan: 'Premium', debut: '2024-01-10', fin: '2024-04-10', active: false },
  ];
  get filtered() { return this.accounts.filter(a => (!this.searchTerm || a.utilisateur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.planFilter === 'all' || a.plan === this.planFilter)); }
  toggleActive(a: any) { a.active = !a.active; }
  ngOnInit(): void {}
}
