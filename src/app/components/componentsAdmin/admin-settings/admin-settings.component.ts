import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-settings', templateUrl: './admin-settings.component.html', styleUrls: ['./admin-settings.component.scss'], standalone: false })
export class AdminSettingsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Settings', active: true }];
  settings = [
    { cle: 'site_name', valeur: 'BigDeals', type: 'texte', description: 'Nom du site' },
    { cle: 'email_contact', valeur: 'contact@bigdeals.com', type: 'email', description: 'Email de contact' },
    { cle: 'max_ads_per_user', valeur: '5', type: 'nombre', description: 'Max annonces par utilisateur (gratuit)' },
    { cle: 'sms_budget_mensuel', valeur: '500', type: 'nombre', description: 'Budget SMS mensuel (DT)' },
    { cle: 'maintenance_mode', valeur: 'false', type: 'booléen', description: 'Mode maintenance' },
    { cle: 'coins_rate', valeur: '10', type: 'nombre', description: 'Coins par action' },
  ];
  editingKey: string | null = null;
  startEdit(cle: string) { this.editingKey = cle; }
  saveEdit() { this.editingKey = null; }
  ngOnInit(): void {}
}
