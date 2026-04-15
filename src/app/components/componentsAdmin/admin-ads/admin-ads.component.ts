import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-ads', templateUrl: './admin-ads.component.html', styleUrls: ['./admin-ads.component.scss'], standalone: false })
export class AdminAdsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Annonces (Ads)', active: true }];
  searchTerm = ''; statusFilter = 'all';
  ads = [
    { id: 1, titre: 'Appartement vue sur mer', annonceur: 'Ali Ben Ammar', categorie: 'Immobilier', date: '2024-01-15', vues: 4500, active: true, boosted: true },
    { id: 2, titre: 'iPhone 14 Pro Max 256GB', annonceur: 'Sami Trabelsi', categorie: 'High-Tech', date: '2024-02-20', vues: 3200, active: true, boosted: false },
    { id: 3, titre: 'Golf 7 GTD 2022', annonceur: 'Karim Mansouri', categorie: 'Automobile', date: '2024-03-01', vues: 2800, active: false, boosted: false },
    { id: 4, titre: 'Villa à Hammamet', annonceur: 'Fatma Khaled', categorie: 'Immobilier', date: '2024-03-15', vues: 5100, active: true, boosted: true },
    { id: 5, titre: 'MacBook Pro M3', annonceur: 'Leila Bouaziz', categorie: 'High-Tech', date: '2024-04-01', vues: 2100, active: true, boosted: false },
  ];
  get filtered() { return this.ads.filter(a => (!this.searchTerm || a.titre.toLowerCase().includes(this.searchTerm.toLowerCase()) || a.annonceur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && a.active) || (this.statusFilter === 'inactive' && !a.active))); }
  toggleActive(a: any) { a.active = !a.active; }
  toggleBoost(a: any) { a.boosted = !a.boosted; }
  delete(id: number) { this.ads = this.ads.filter(a => a.id !== id); }
  ngOnInit(): void {}
}
