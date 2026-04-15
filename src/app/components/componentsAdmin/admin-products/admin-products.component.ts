import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-products', templateUrl: './admin-products.component.html', styleUrls: ['./admin-products.component.scss'], standalone: false })
export class AdminProductsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Produits', active: true }];
  searchTerm = ''; statusFilter = 'all';
  products = [
    { id: 1, titre: 'Abonnement Premium Annuel', categorie: 'Services', prix: 199, stock: 999, date: '2024-01-01', active: true, boosted: false },
    { id: 2, titre: 'Pack Boost Annonce x5', categorie: 'Marketing', prix: 50, stock: 500, date: '2024-01-15', active: true, boosted: true },
    { id: 3, titre: 'Abonnement PRO Mensuel', categorie: 'Services', prix: 29, stock: 999, date: '2024-02-01', active: true, boosted: false },
    { id: 4, titre: 'Pack Coins 1000', categorie: 'Coins', prix: 10, stock: 999, date: '2024-03-01', active: false, boosted: false },
  ];
  get filtered() { return this.products.filter(p => (!this.searchTerm || p.titre.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && p.active) || (this.statusFilter === 'inactive' && !p.active))); }
  toggleActive(p: any) { p.active = !p.active; }
  delete(id: number) { this.products = this.products.filter(p => p.id !== id); }
  ngOnInit(): void {}
}
