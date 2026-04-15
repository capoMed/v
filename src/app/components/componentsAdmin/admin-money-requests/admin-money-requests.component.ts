import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-money-requests', templateUrl: './admin-money-requests.component.html', styleUrls: ['./admin-money-requests.component.scss'], standalone: false })
export class AdminMoneyRequestsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: "Demandes d'argent", active: true }];
  searchTerm = ''; statusFilter = 'all';
  requests = [
    { id: 'DAR-001', utilisateur: 'Ali Ben Ammar', montant: 500, methode: 'Virement', date: '2024-01-20', statut: 'approuvé' },
    { id: 'DAR-002', utilisateur: 'Fatma Khaled', montant: 1200, methode: 'PayPal', date: '2024-02-05', statut: 'en attente' },
    { id: 'DAR-003', utilisateur: 'Sami Trabelsi', montant: 300, methode: 'Virement', date: '2024-03-01', statut: 'refusé' },
    { id: 'DAR-004', utilisateur: 'Leila Bouaziz', montant: 750, methode: 'PayPal', date: '2024-03-25', statut: 'approuvé' },
  ];
  get filtered() { return this.requests.filter(r => (!this.searchTerm || r.utilisateur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || r.statut === this.statusFilter)); }
  approve(r: any) { r.statut = 'approuvé'; }
  reject(r: any) { r.statut = 'refusé'; }
  getStatusClass(s: string) { return s === 'approuvé' ? 'bg-success-subtle text-success' : s === 'en attente' ? 'bg-warning-subtle text-warning' : 'bg-danger-subtle text-danger'; }
  ngOnInit(): void {}
}
