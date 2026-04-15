import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-orders', templateUrl: './admin-orders.component.html', styleUrls: ['./admin-orders.component.scss'], standalone: false })
export class AdminOrdersComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Commandes', active: true }];
  searchTerm = ''; statusFilter = 'all';
  orders = [
    { id: 'CMD-001', client: 'Ali Ben Ammar', montant: 450.00, date: '2024-01-15', statut: 'livré' },
    { id: 'CMD-002', client: 'Sami Trabelsi', montant: 120.50, date: '2024-02-01', statut: 'en attente' },
    { id: 'CMD-003', client: 'Fatma Khaled', montant: 850.00, date: '2024-02-20', statut: 'en cours' },
    { id: 'CMD-004', client: 'Karim Mansouri', montant: 299.00, date: '2024-03-05', statut: 'livré' },
    { id: 'CMD-005', client: 'Leila Bouaziz', montant: 65.00, date: '2024-03-15', statut: 'annulé' },
  ];
  get filtered() { return this.orders.filter(o => (!this.searchTerm || o.id.toLowerCase().includes(this.searchTerm.toLowerCase()) || o.client.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || o.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'livré' ? { 'bg-success-subtle': true, 'text-success': true } : s === 'en attente' ? { 'bg-warning-subtle': true, 'text-warning': true } : s === 'en cours' ? { 'bg-info-subtle': true, 'text-info': true } : { 'bg-danger-subtle': true, 'text-danger': true }; }
  ngOnInit(): void {}
}
