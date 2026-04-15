import { MenuItem } from '../../layouts/sidebar/menu.model';

export const MENU_ADMIN: MenuItem[] = [
    {
        id: 1,
        label: 'Dashboard Admin',
        isTitle: true
    },
    {
        id: 2,
        label: 'Accueil Stat',
        icon: 'ri-dashboard-line',
        link: '/dashboards/admin'
    },
    {
        id: 3,
        label: 'Gestion des Accès',
        isTitle: true
    },
    {
        id: 4,
        label: 'Rôles & Permissions',
        icon: 'ri-shield-keyhole-line',
        link: '/admin/roles-permissions'
    },
    {
        id: 5,
        label: 'Gestion des Utilisateurs',
        icon: 'ri-team-line',
        link: '/admin/users'
    },
    {
        id: 6,
        label: 'Gestion Premium',
        icon: 'ri-vip-crown-line',
        link: '/admin/premium-accounts'
    },
    {
        id: 7,
        label: 'E-Commerce & Offres',
        isTitle: true
    },
    {
        id: 8,
        label: 'Catégories',
        icon: 'ri-list-settings-line',
        link: '/admin/categories'
    },
    {
        id: 9,
        label: 'Produits',
        icon: 'ri-shopping-basket-line',
        link: '/admin/products'
    },
    {
        id: 10,
        label: 'Annonces (Ads)',
        icon: 'ri-advertisement-line',
        link: '/admin/ads'
    },
    {
        id: 11,
        label: 'Deals',
        icon: 'ri-hand-coin-line',
        link: '/admin/deals'
    },
    {
        id: 12,
        label: 'Gestion des Coins',
        icon: 'ri-coin-line',
        link: '/admin/coins'
    },
    {
        id: 13,
        label: 'Commandes & Finances',
        isTitle: true
    },
    {
        id: 14,
        label: 'Commandes',
        icon: 'ri-shopping-cart-2-line',
        link: '/admin/orders'
    },
    {
        id: 15,
        label: 'Achats (Purchases)',
        icon: 'ri-bank-card-line',
        link: '/admin/purchases'
    },
    {
        id: 16,
        label: 'Factures / Devis / Bons',
        icon: 'ri-receipt-line',
        link: '/admin/invoices'
    },
    {
        id: 17,
        label: 'Les Remises',
        icon: 'ri-price-tag-3-line',
        link: '/admin/discounts'
    },
    {
        id: 18,
        label: 'Mode Paiement',
        icon: 'ri-money-dollar-circle-line',
        link: '/admin/payments-config'
    },
    {
        id: 19,
        label: 'Demandes d\'argent',
        icon: 'ri-exchange-dollar-line',
        link: '/admin/money-requests'
    },
    {
        id: 20,
        label: 'Logistique & Régions',
        isTitle: true
    },
    {
        id: 21,
        label: 'Countries',
        icon: 'ri-earth-line',
        link: '/admin/countries'
    },
    {
        id: 22,
        label: 'Cities',
        icon: 'ri-building-line',
        link: '/admin/cities'
    },
    {
        id: 23,
        label: 'Transports',
        icon: 'ri-truck-line',
        link: '/admin/transport'
    },
    {
        id: 24,
        label: 'Support & Communication',
        isTitle: true
    },
    {
        id: 25,
        label: 'Réclamations',
        icon: 'ri-alert-line',
        link: '/admin/reclamations'
    },
    {
        id: 26,
        label: 'Reviews',
        icon: 'ri-star-line',
        link: '/admin/reviews'
    },
    {
        id: 27,
        label: 'Discussions',
        icon: 'ri-discuss-line',
        link: '/admin/discussions'
    },
    {
        id: 28,
        label: 'Gestion SMS',
        icon: 'ri-message-3-line',
        link: '/admin/sms'
    },
    {
        id: 29,
        label: 'Marketing & Gamification',
        isTitle: true
    },
    {
        id: 30,
        label: 'Winners',
        icon: 'ri-trophy-line',
        link: '/admin/winners'
    },
    {
        id: 31,
        label: 'Prizes',
        icon: 'ri-gift-line',
        link: '/admin/prizes'
    },
    {
        id: 32,
        label: 'Système',
        isTitle: true
    },
    {
        id: 33,
        label: 'Settings',
        icon: 'ri-settings-3-line',
        link: '/admin/settings'
    },
    {
        id: 34,
        label: 'Rapports (Multi-dates)',
        icon: 'ri-file-chart-line',
        link: '/admin/reports'
    }
];
