import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-placeholder',
  templateUrl: './admin-placeholder.component.html',
  styleUrls: ['./admin-placeholder.component.scss'],
  standalone: false
})
export class AdminPlaceholderComponent implements OnInit {
  pageName: string = 'Page Admin';

  // Navigation page name map for nice display
  private pageNames: { [key: string]: string } = {
    'roles-permissions': 'Gestion des Rôles & Permissions',
    'users': 'Gestion des Utilisateurs',
    'premium-accounts': 'Gestion Premium',
    'categories': 'Gestion des Catégories',
    'products': 'Gestion des Produits',
    'ads': 'Gestion des Annonces (Ads)',
    'deals': 'Gestion des Deals',
    'coins': 'Gestion des Coins',
    'orders': 'Gestion des Commandes',
    'purchases': 'Gestion des Achats',
    'invoices': 'Factures / Devis / Bons',
    'discounts': 'Gestion des Remises',
    'payments-config': 'Intégration Mode Paiement',
    'money-requests': "Demandes d'argent",
    'countries': 'Gestion des Countries',
    'cities': 'Gestion des Cities',
    'transport': 'Gestion des Transports',
    'reclamations': 'Réclamations',
    'reviews': 'Reviews',
    'discussions': 'Discussions Utilisateurs',
    'sms': 'Gestion SMS',
    'winners': 'Gestion des Winners',
    'prizes': 'Gestion des Prizes',
    'settings': 'Settings',
    'reports': 'Rapports (Multi-dates)',
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Get current route segment to show the right page name
    const urlSegment = this.route.snapshot.url[0]?.path || '';
    this.pageName = this.pageNames[urlSegment] || 'Page Admin';
  }
}
