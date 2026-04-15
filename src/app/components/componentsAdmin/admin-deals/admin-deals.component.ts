import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-deals', templateUrl: './admin-deals.component.html', styleUrls: ['./admin-deals.component.scss'], standalone: false })
export class AdminDealsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Deals', active: true }];
  searchTerm = ''; statusFilter = 'all';
  deals = [
    { id: 1, titre: '50% sur Hôtel 5★ Hammamet', annonceur: 'HotelGroup', date: '2024-01-10', dateExpiration: '2024-06-30', prix: 299, reduction: 50, active: true, boosted: true },
    { id: 2, titre: 'Abonnement Salle de Sport - 3 mois', annonceur: 'FitZone', date: '2024-02-01', dateExpiration: '2024-05-01', prix: 150, reduction: 30, active: true, boosted: false },
    { id: 3, titre: 'Repas pour 2 au Restaurant Le Panorama', annonceur: 'LeBeauResto', date: '2024-03-05', dateExpiration: '2024-07-05', prix: 80, reduction: 20, active: false, boosted: false },
    { id: 4, titre: 'Formation Angular 17 - Accès à vie', annonceur: 'DevAcademy', date: '2024-04-01', dateExpiration: '2024-12-31', prix: 199, reduction: 60, active: true, boosted: true },
  ];
  get filtered() { return this.deals.filter(d => (!this.searchTerm || d.titre.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && d.active) || (this.statusFilter === 'inactive' && !d.active))); }
  toggleActive(d: any) { d.active = !d.active; }
  toggleBoost(d: any) { d.boosted = !d.boosted; }
  delete(id: number) { this.deals = this.deals.filter(d => d.id !== id); }
  ngOnInit(): void {}
}
