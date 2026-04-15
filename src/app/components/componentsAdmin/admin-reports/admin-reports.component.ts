import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-reports', templateUrl: './admin-reports.component.html', styleUrls: ['./admin-reports.component.scss'], standalone: false })
export class AdminReportsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Rapports (Multi-dates)', active: true }];
  dateDebut = '2024-01-01'; dateFin = '2024-12-31';
  rapportType = 'general';
  rapports = [
    { nom: 'Rapport Général', description: 'Vue d\'ensemble des KPIs', icone: 'ri-file-chart-line', couleur: 'primary' },
    { nom: 'Rapport Utilisateurs', description: 'Inscriptions, activité, rôles', icone: 'ri-team-line', couleur: 'success' },
    { nom: 'Rapport Annonces', description: 'Publications et performances des annonces', icone: 'ri-advertisement-line', couleur: 'warning' },
    { nom: 'Rapport Finances', description: 'Revenus, paiements, remboursements', icone: 'ri-money-dollar-circle-line', couleur: 'info' },
    { nom: 'Rapport SMS', description: 'Volume et coût des SMS envoyés', icone: 'ri-message-3-line', couleur: 'danger' },
  ];
  generer(rapport: any) { alert(`Génération du rapport "${rapport.nom}" du ${this.dateDebut} au ${this.dateFin}...`); }
  ngOnInit(): void {}
}
