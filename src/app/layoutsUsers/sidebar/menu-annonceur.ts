import { MenuItem } from './menu.model';

export const MENU_ANNONCEUR: MenuItem[] = [
    {
        id: 1,
        label: 'MENU',
        isTitle: true
    },
    {
        id: 2,
        label: 'Tableau de bord',
        icon: 'ri-dashboard-2-line',
        link: '/dashboards/annonceur'
    },
    {
        id: 3,
        label: 'Statistiques',
        icon: 'ri-bar-chart-box-line',
        link: '/dashboards/annonceur/stats'
    },
    {
        id: 4,
        label: 'Vérification',
        isTitle: true
    },
    {
        id: 5,
        label: 'Validation Profil',
        icon: 'ri-shield-user-line',
        subItems: [
            { id: 6, label: 'Profil Professionnel (Patente)', link: '/pages/verification/professional' },
            { id: 7, label: 'Vérification Identité (CIN)', link: '/pages/verification/identity' }
        ]
    },
    {
        id: 8,
        label: 'Gestion Marketplace',
        isTitle: true
    },
    {
        id: 9,
        label: 'Mes Annonces',
        icon: 'ri-advertisement-line',
        subItems: [
            { id: 10, label: 'Ajouter une Annonce', link: '/ecommerce/ads/add' },
            { id: 11, label: 'Mes Annonces Ajoutées', link: '/ecommerce/ads/list' },
            { id: 12, label: 'Wishlist Annonces', link: '/ecommerce/wishlist' }
        ]
    },
    {
        id: 13,
        label: 'Mes Deals',
        icon: 'ri-hand-coin-line',
        subItems: [
            { id: 14, label: 'Ajouter un Deal', link: '/ecommerce/ads/add' },
            { id: 15, label: 'Mes Deals Actifs', link: '/ecommerce/deals/list' },
            { id: 16, label: 'Wishlist Deals', link: '/ecommerce/wishlist' }
        ]
    },
    {
        id: 17,
        label: 'Mes Produits',
        icon: 'ri-shopping-basket-2-line',
        subItems: [
            { id: 18, label: 'Ajouter un Produit', link: '/ecommerce/ads/add' },
            { id: 19, label: 'Mes Produits', link: '/ecommerce/products/list' },
            { id: 20, label: 'Wishlist Produits', link: '/ecommerce/wishlist' }
        ]
    },
    {
        id: 21,
        label: 'Prizes (Récompenses)',
        icon: 'ri-gift-line',
        link: '/ecommerce/orders/winners'
    },
    {
        id: 22,
        label: 'Ventes & Achats',
        isTitle: true
    },
    {
        id: 23,
        label: 'Mes Ventes (Commandes)',
        icon: 'ri-exchange-dollar-line',
        link: '/ecommerce/orders/sales'
    },
    {
        id: 24,
        label: 'Mes Achats',
        icon: 'ri-shopping-cart-2-line',
        link: '/ecommerce/orders/purchases'
    },
    {
        id: 25,
        label: 'Gagnants des Commandes',
        icon: 'ri-trophy-line',
        link: '/ecommerce/orders/winners'
    },
    {
        id: 26,
        label: 'Suivi Livraison',
        icon: 'ri-truck-line',
        link: '/ecommerce/shipping'
    },
    {
        id: 27,
        label: 'Finance & Premium',
        isTitle: true
    },
    {
        id: 28,
        label: 'Premium Account',
        icon: 'ri-vip-crown-line',
        link: '/pages/premium'
    },
    {
        id: 29,
        label: 'Mon Portefeuille (Wallet)',
        icon: 'ri-wallet-3-line',
        link: '/pages/wallet'
    },
    {
        id: 30,
        label: 'Achat Jetons (Coins)',
        icon: 'ri-coin-line',
        link: '/pages/coins'
    },
    {
        id: 31,
        label: 'Communication',
        isTitle: true
    },
    {
        id: 32,
        label: 'Messagerie (Chat)',
        icon: 'ri-chat-3-line',
        link: '/apps/chat'
    },
    {
        id: 33,
        label: 'Mes Abonnés',
        icon: 'ri-group-line',
        link: '/pages/profile'
    },
    {
        id: 34,
        label: 'Mes Annonceurs',
        icon: 'ri-user-star-line',
        link: '/pages/profile'
    },
    {
        id: 35,
        label: 'Utilisateurs Bannis',
        icon: 'ri-user-forbid-line',
        link: '/pages/profile'
    },
    {
        id: 36,
        label: 'Support',
        isTitle: true
    },
    {
        id: 37,
        label: 'Réclamations',
        icon: 'ri-error-warning-line',
        link: '/pages/claims'
    },
    {
        id: 38,
        label: 'Historique & Factures',
        icon: 'ri-file-list-3-line',
        link: '/pages/history'
    },
    {
        id: 39,
        label: 'Contact Support Admin',
        icon: 'ri-customer-service-2-line',
        link: '/pages/support'
    }
];
