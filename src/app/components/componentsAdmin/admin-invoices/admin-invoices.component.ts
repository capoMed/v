import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-invoices', templateUrl: './admin-invoices.component.html', styleUrls: ['./admin-invoices.component.scss'], standalone: false })
export class AdminInvoicesComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Factures / Devis / Bons', active: true }];
  searchTerm = ''; typeFilter = 'all';
  invoices = [
    { id: 'FAC-001', client: 'Ali Ben Ammar', type: 'Facture', montant: 450, date: '2024-01-15', statut: 'payé' },
    { id: 'DEV-001', client: 'Sami Trabelsi', type: 'Devis', montant: 1200, date: '2024-02-01', statut: 'en attente' },
    { id: 'BON-001', client: 'Fatma Khaled', type: 'Bon d\'achat', montant: 200, date: '2024-03-01', statut: 'utilisé' },
    { id: 'FAC-002', client: 'Leila Bouaziz', type: 'Facture', montant: 299, date: '2024-03-20', statut: 'payé' },
    { id: 'LIV-001', client: 'Karim Mansouri', type: 'Bon de livraison', montant: 30, date: '2024-04-01', statut: 'livré' },
  ];
  get filtered() { return this.invoices.filter(i => (!this.searchTerm || i.id.toLowerCase().includes(this.searchTerm.toLowerCase()) || i.client.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.typeFilter === 'all' || i.type === this.typeFilter)); }
  getTypeClass(t: string) { return t === 'Facture' ? 'bg-primary-subtle text-primary' : t === 'Devis' ? 'bg-info-subtle text-info' : t === 'Bon d\'achat' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'; }
  ngOnInit(): void {}
}
