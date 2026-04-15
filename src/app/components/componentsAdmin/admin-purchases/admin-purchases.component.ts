import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-purchases', templateUrl: './admin-purchases.component.html', styleUrls: ['./admin-purchases.component.scss'], standalone: false })
export class AdminPurchasesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Achats (Purchases)', active: true }];
  searchTerm = ''; statusFilter = 'all';
  purchases = [
    { id: 'PUR-001', client: 'Ali Ben Ammar', produit: 'Abonnement Premium Annuel', montant: 199, date: '2024-01-15', statut: 'completé', methode: 'Carte Visa' },
    { id: 'PUR-002', client: 'Sami Trabelsi', produit: 'Pack Boost Annonce x5', montant: 50, date: '2024-02-01', statut: 'completé', methode: 'PayPal' },
    { id: 'PUR-003', client: 'Fatma Khaled', produit: 'Abonnement PRO Mensuel', montant: 29, date: '2024-02-20', statut: 'en attente', methode: 'Virement' },
    { id: 'PUR-004', client: 'Leila Bouaziz', produit: 'Pack Coins 1000', montant: 10, date: '2024-03-05', statut: 'remboursé', methode: 'Carte Visa' },
  ];
  get filtered() { return this.purchases.filter(p => (!this.searchTerm || p.client.toLowerCase().includes(this.searchTerm.toLowerCase()) || p.id.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || p.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'completé' ? 'bg-success-subtle text-success' : s === 'en attente' ? 'bg-warning-subtle text-warning' : 'bg-danger-subtle text-danger'; }
  ngOnInit(): void {}
}
