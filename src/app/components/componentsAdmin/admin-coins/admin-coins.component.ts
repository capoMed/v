import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-coins', templateUrl: './admin-coins.component.html', styleUrls: ['./admin-coins.component.scss'], standalone: false })
export class AdminCoinsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Gestion des Coins', active: true }];
  searchTerm = ''; typeFilter = 'all';
  coins = [
    { id: 1, type: 'Ads', titre: 'Coin annonce publiée', valeur: 10, utilisateur: 'Ali Ben Ammar', date: '2024-01-15' },
    { id: 2, type: 'Deals', titre: 'Coin deal activé', valeur: 20, utilisateur: 'Sami Trabelsi', date: '2024-02-01' },
    { id: 3, type: 'Prize', titre: 'Coin tirage mars', valeur: 50, utilisateur: 'Fatma Khaled', date: '2024-03-31' },
    { id: 4, type: 'Ads', titre: 'Coin annonce boostée', valeur: 5, utilisateur: 'Leila Bouaziz', date: '2024-04-01' },
  ];
  get filtered() { return this.coins.filter(c => (!this.searchTerm || c.titre.toLowerCase().includes(this.searchTerm.toLowerCase()) || c.utilisateur.toLowerCase().includes(this.searchTerm.toLowerCase())) && (this.typeFilter === 'all' || c.type === this.typeFilter)); }
  getTypeClass(t: string) { return t === 'Ads' ? 'bg-primary-subtle text-primary' : t === 'Deals' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'; }
  ngOnInit(): void {}
}
