import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-sms', templateUrl: './admin-sms.component.html', styleUrls: ['./admin-sms.component.scss'], standalone: false })
export class AdminSmsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion SMS', active: true }];
  searchTerm = ''; statusFilter = 'all';
  budgetTotal = 500; budgetUtilise = 312;
  get budgetPct() { return Math.round((this.budgetUtilise / this.budgetTotal) * 100); }
  smsLogs = [
    { id: 1, destinataire: '+216 20 123 456', message: 'Votre code OTP est : 482931', date: '2024-04-01 10:25', statut: 'envoyé', cout: 0.05 },
    { id: 2, destinataire: '+216 55 789 012', message: 'Bienvenue sur BigDeals! Profitez...', date: '2024-04-01 11:00', statut: 'envoyé', cout: 0.05 },
    { id: 3, destinataire: '+212 61 234 567', message: 'Votre commande CMD-003 a été livrée', date: '2024-04-02 09:15', statut: 'échec', cout: 0.00 },
    { id: 4, destinataire: '+33 6 12 34 56 78', message: 'Votre deal expire dans 24h!', date: '2024-04-02 14:30', statut: 'envoyé', cout: 0.08 },
  ];
  get filtered() { return this.smsLogs.filter(s => (!this.searchTerm || s.destinataire.includes(this.searchTerm) || s.message.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || s.statut === this.statusFilter)); }
  getStatusClass(s: string) { return s === 'envoyé' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'; }
  ngOnInit(): void {}
}
