import { Component, OnInit } from '@angular/core';
@Component({ selector: 'app-admin-payments', templateUrl: './admin-payments.component.html', styleUrls: ['./admin-payments.component.scss'], standalone: false })
export class AdminPaymentsComponent implements OnInit {
  breadCrumbItems = [{ label: 'Admin' }, { label: 'Intégration Mode Paiement', active: true }];
  payments = [
    { id: 1, methode: 'Carte Visa/Mastercard', fournisseur: 'Stripe', frais: '2.9% + 0.30$', active: true, icon: 'ri-bank-card-line' },
    { id: 2, methode: 'PayPal', fournisseur: 'PayPal Inc.', frais: '3.49% + fixe', active: true, icon: 'ri-paypal-line' },
    { id: 3, methode: 'Virement Bancaire', fournisseur: 'BIAT', frais: 'Gratuit', active: true, icon: 'ri-bank-line' },
    { id: 4, methode: 'Paiement Mobile (D17)', fournisseur: 'Telnet', frais: '1.5%', active: false, icon: 'ri-smartphone-line' },
    { id: 5, methode: 'Google Pay', fournisseur: 'Google', frais: '2.9%', active: true, icon: 'ri-google-line' },
  ];
  toggleActive(p: any) { p.active = !p.active; }
  ngOnInit(): void {}
}
