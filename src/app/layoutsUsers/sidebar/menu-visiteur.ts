import { MenuItem } from './menu.model';

export const MENU_VISITEUR: MenuItem[] = [
    {
        id: 1,
        label: 'MENU',
        isTitle: true
    },
    {
        id: 2,
        label: 'Dashboard',
        icon: 'ri-dashboard-2-line',
        link: '/dashboards/visiteur'
    },
    {
        id: 3,
        label: 'Marketplace',
        isTitle: true
    },
    {
        id: 4,
        label: 'Toutes les Annonces',
        icon: 'ri-advertisement-line',
        link: '/ecommerce/ads'
    },
    {
        id: 5,
        label: 'Tous les Deals',
        icon: 'ri-hand-coin-line',
        link: '/ecommerce/deals'
    },
    {
        id: 6,
        label: 'Ma Wishlist',
        isTitle: true
    },
    {
        id: 7,
        label: 'Annonces Favorites',
        icon: 'ri-heart-line',
        link: '/ecommerce/wishlist'
    },
    {
        id: 8,
        label: 'Deals Favoris',
        icon: 'ri-heart-fill',
        link: '/ecommerce/wishlist'
    },
    {
        id: 9,
        label: 'Produits Favoris',
        icon: 'ri-shopping-basket-line',
        link: '/ecommerce/wishlist'
    },
    {
        id: 10,
        label: 'Mes Activités',
        isTitle: true
    },
    {
        id: 11,
        label: 'Mes Achats/Commandes',
        icon: 'ri-shopping-cart-line',
        link: '/ecommerce/orders/purchases'
    },
    {
        id: 12,
        label: 'Vérification Identité',
        icon: 'ri-shield-user-line',
        link: '/pages/verification/identity'
    },
    {
        id: 13,
        label: 'Social',
        isTitle: true
    },
    {
        id: 14,
        label: 'Mes Messagerie (Chat)',
        icon: 'ri-chat-3-line',
        link: '/apps/chat'
    },
    {
        id: 15,
        label: 'Annonceurs suivis',
        icon: 'ri-user-follow-line',
        link: '/pages/profile'
    },
    {
        id: 16,
        label: 'Mon Profil',
        icon: 'ri-user-settings-line',
        link: '/pages/profile'
    },
    {
        id: 17,
        label: 'Assistance',
        isTitle: true
    },
    {
        id: 18,
        label: 'Réclamations',
        icon: 'ri-error-warning-line',
        link: '/pages/claims'
    },
    {
        id: 19,
        label: 'Fidélité & Coins',
        icon: 'ri-coin-line',
        link: '/pages/wallet'
    }
];
