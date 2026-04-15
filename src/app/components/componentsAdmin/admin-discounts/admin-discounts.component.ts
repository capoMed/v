import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-discounts', templateUrl: './admin-discounts.component.html', styleUrls: ['./admin-discounts.component.scss'], standalone: false })
export class AdminDiscountsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Les Remises', active: true }];
  searchTerm = ''; statusFilter = 'all';
  discounts = [
    { id: 1, code: 'PROMO20', type: 'Pourcentage', valeur: 20, usages: 45, maxUsages: 100, expiration: '2024-06-30', active: true },
    { id: 2, code: 'ETE2024', type: 'Montant fixe', valeur: 50, usages: 12, maxUsages: 50, expiration: '2024-08-31', active: true },
    { id: 3, code: 'PREMIUM50', type: 'Pourcentage', valeur: 50, usages: 100, maxUsages: 100, expiration: '2024-04-30', active: false },
  ];
  get filtered() { return this.discounts.filter(d => (!this.searchTerm || d.code.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.statusFilter === 'all' || (this.statusFilter === 'active' && d.active) || (this.statusFilter === 'inactive' && !d.active))); }
  toggleActive(d: any) { d.active = !d.active; }
  delete(id: number) { this.discounts = this.discounts.filter(d => d.id !== id); }
  ngOnInit(): void {}
}
