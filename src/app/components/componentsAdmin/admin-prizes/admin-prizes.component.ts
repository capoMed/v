import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-prizes', templateUrl: './admin-prizes.component.html', styleUrls: ['./admin-prizes.component.scss'], standalone: false })
export class AdminPrizesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Prizes', active: true }];
  searchTerm = ''; statusFilter = 'all';
  prizes = [
    { id: 1, titre: 'iPhone 14 Pro Max', type: 'Électronique', valeur: 1400, date: '2024-01-01', dateExpiration: '2024-06-30', active: true },
    { id: 2, titre: 'Bon Voyage 5★ Hammamet', type: 'Voyage', valeur: 800, date: '2024-02-01', dateExpiration: '2024-12-31', active: true },
    { id: 3, titre: 'MacBook Air M2', type: 'Électronique', valeur: 1800, date: '2024-03-01', dateExpiration: '2024-09-30', active: false },
    { id: 4, titre: 'Bon shopping 500 DT', type: 'Bon d\'achat', valeur: 500, date: '2024-04-01', dateExpiration: '2024-07-31', active: true },
  ];
  get filtered() { return this.prizes.filter(p => (!this.searchTerm || p.titre.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && p.active) || (this.statusFilter === 'inactive' && !p.active))); }
  toggleActive(p: any) { p.active = !p.active; }
  delete(id: number) { this.prizes = this.prizes.filter(p => p.id !== id); }
  ngOnInit(): void {}
}
