import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbToastModule, NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { FlatpickrModule } from 'angularx-flatpickr';
import { CountUpModule } from 'ngx-countup';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { SimplebarAngularModule } from 'simplebar-angular';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { LightboxModule } from 'ngx-lightbox';
import { defineElement } from "@lordicon/element";
import lottie from 'lottie-web';
import { RouterModule, Routes } from '@angular/router';

// Admin Components
import { AdminPlaceholderComponent } from './admin-placeholder/admin-placeholder.component';
import { AdminUsersComponent } from './admin-users/admin-users.component';
import { AdminCategoriesComponent } from './admin-categories/admin-categories.component';
import { AdminCountriesComponent } from './admin-countries/admin-countries.component';
import { AdminCitiesComponent } from './admin-cities/admin-cities.component';
import { AdminRolesComponent } from './admin-roles/admin-roles.component';
import { AdminAdsComponent } from './admin-ads/admin-ads.component';
import { AdminDealsComponent } from './admin-deals/admin-deals.component';
import { AdminProductsComponent } from './admin-products/admin-products.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { AdminPurchasesComponent } from './admin-purchases/admin-purchases.component';
import { AdminCoinsComponent } from './admin-coins/admin-coins.component';
import { AdminInvoicesComponent } from './admin-invoices/admin-invoices.component';
import { AdminDiscountsComponent } from './admin-discounts/admin-discounts.component';
import { AdminPaymentsComponent } from './admin-payments/admin-payments.component';
import { AdminMoneyRequestsComponent } from './admin-money-requests/admin-money-requests.component';
import { AdminReclamationsComponent } from './admin-reclamations/admin-reclamations.component';
import { AdminReviewsComponent } from './admin-reviews/admin-reviews.component';
import { AdminDiscussionsComponent } from './admin-discussions/admin-discussions.component';
import { AdminSmsComponent } from './admin-sms/admin-sms.component';
import { AdminWinnersComponent } from './admin-winners/admin-winners.component';
import { AdminPrizesComponent } from './admin-prizes/admin-prizes.component';
import { AdminPremiumComponent } from './admin-premium/admin-premium.component';
import { AdminTransportComponent } from './admin-transport/admin-transport.component';
import { AdminSettingsComponent } from './admin-settings/admin-settings.component';
import { AdminReportsComponent } from './admin-reports/admin-reports.component';

const routes: Routes = [
  { path: 'reclamations', loadChildren: () => import('./reclamations/reclamations.module').then(m => m.ReclamationsModule) },
  { path: 'roles-permissions', component: AdminRolesComponent },
  { path: 'users', component: AdminUsersComponent },
  { path: 'premium-accounts', component: AdminPremiumComponent },
  { path: 'categories', component: AdminCategoriesComponent },
  { path: 'products', component: AdminProductsComponent },
  { path: 'ads', component: AdminAdsComponent },
  { path: 'deals', component: AdminDealsComponent },
  { path: 'coins', component: AdminCoinsComponent },
  { path: 'orders', component: AdminOrdersComponent },
  { path: 'purchases', component: AdminPurchasesComponent },
  { path: 'invoices', component: AdminInvoicesComponent },
  { path: 'discounts', component: AdminDiscountsComponent },
  { path: 'payments-config', component: AdminPaymentsComponent },
  { path: 'money-requests', component: AdminMoneyRequestsComponent },
  { path: 'countries', component: AdminCountriesComponent },
  { path: 'cities', component: AdminCitiesComponent },
  { path: 'transport', component: AdminTransportComponent },
  { path: 'reviews', component: AdminReviewsComponent },
  { path: 'discussions', component: AdminDiscussionsComponent },
  { path: 'sms', component: AdminSmsComponent },
  { path: 'winners', component: AdminWinnersComponent },
  { path: 'prizes', component: AdminPrizesComponent },
  { path: 'settings', component: AdminSettingsComponent },
  { path: 'reports', component: AdminReportsComponent },
];

@NgModule({
  declarations: [
    AdminPlaceholderComponent,
    AdminUsersComponent,
    AdminCategoriesComponent,
    AdminCountriesComponent,
    AdminCitiesComponent,
    AdminRolesComponent,
    AdminAdsComponent,
    AdminDealsComponent,
    AdminProductsComponent,
    AdminOrdersComponent,
    AdminPurchasesComponent,
    AdminCoinsComponent,
    AdminInvoicesComponent,
    AdminDiscountsComponent,
    AdminPaymentsComponent,
    AdminMoneyRequestsComponent,
    AdminReclamationsComponent,
    AdminReviewsComponent,
    AdminDiscussionsComponent,
    AdminSmsComponent,
    AdminWinnersComponent,
    AdminPrizesComponent,
    AdminPremiumComponent,
    AdminTransportComponent,
    AdminSettingsComponent,
    AdminReportsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgbToastModule,
    NgbProgressbarModule,
    FlatpickrModule.forRoot(),
    RouterModule.forChild(routes),
    CountUpModule,
    NgApexchartsModule,
    LeafletModule,
    NgbDropdownModule,
    SimplebarAngularModule,
    SlickCarouselModule,
    LightboxModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ComponentsAdminModule {
  constructor() {
    defineElement(lottie.loadAnimation);
  }
}
