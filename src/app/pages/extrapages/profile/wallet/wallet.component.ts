import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-wallet',
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.scss'],
  standalone: false
})
export class WalletComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  coinBalance: number = 240;
  moneyBalance: number = 1500.50;
  
  transactions = [
    { type: 'Achat Coins', amount: '-50 DT', coins: '+50', date: '12-04-2024', status: 'Confirmé' },
    { type: 'Vente Produit', amount: '+120 DT', coins: '0', date: '10-04-2024', status: 'Confirmé' },
    { type: 'Publication Annonce', amount: '0', coins: '-10', date: '09-04-2024', status: 'Retiré' }
  ];

  coinPackages = [
    { name: 'Starter', coins: 10, price: '10 DT', color: 'primary' },
    { name: 'Premium', coins: 100, price: '80 DT', color: 'success' },
    { name: 'Elite', coins: 500, price: '350 DT', color: 'warning' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Pages' },
      { label: 'Mon Portefeuille', active: true }
    ];
  }

}
