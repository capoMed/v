import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Component pages
import { StarterComponent } from "./starter/starter.component";
import { ProfileComponent } from "./profile/profile/profile.component";
import { SettingsComponent } from "./profile/settings/settings.component";
import { TeamComponent } from "./team/team.component";
import { TimelineComponent } from "./timeline/timeline.component";
import { FaqsComponent } from "./faqs/faqs.component";
import { PricingComponent } from "./pricing/pricing.component";
import { GalleryComponent } from "./gallery/gallery.component";
import { SitemapComponent } from "./sitemap/sitemap.component";
import { SearchResultsComponent } from "./search-results/search-results.component";
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsConditionComponent } from './terms-condition/terms-condition.component';
import { PagesBlogListComponent } from './pages-blog-list/pages-blog-list.component';
import { PagesBlogGridComponent } from './pages-blog-grid/pages-blog-grid.component';
import { PagesBlogOverviewComponent } from './pages-blog-overview/pages-blog-overview.component';
import { VerificationComponent } from './profile/verification/verification.component';
import { ComingSoonFeatureComponent } from './coming-soon-feature/coming-soon-feature.component';
import { WalletComponent } from './profile/wallet/wallet.component';
import { SupportComponent } from './profile/support/support.component';

const routes: Routes = [
  {
    path: 'starter',
    component: StarterComponent
  },
  {
    path: 'profile',
    component: ProfileComponent
  },
  {
    path: 'profile-setting',
    component: SettingsComponent
  },
  {
    path: 'team',
    component: TeamComponent
  },
  {
    path: 'timeline',
    component: TimelineComponent
  },
  {
    path: 'faqs',
    component: FaqsComponent
  },
  {
    path: 'pricing',
    component: PricingComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent
  },
  {
    path: 'sitemap',
    component: SitemapComponent
  },
  {
    path: 'search-results',
    component: SearchResultsComponent
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent
  },
  {
    path: 'terms-condition',
    component: TermsConditionComponent
  },
  {
    path: 'pages-blog-list',
    component: PagesBlogListComponent
  },
  {
    path: 'pages-blog-grid',
    component: PagesBlogGridComponent
  },
  {
    path: 'pages-blog-overview',
    component: PagesBlogOverviewComponent
  },
  {
    path: 'verification/professional',
    component: VerificationComponent
  },
  {
    path: 'verification/identity',
    component: VerificationComponent
  },
  {
    path: 'premium',
    component: ComingSoonFeatureComponent
  },
  {
    path: 'wallet',
    component: WalletComponent
  },
  {
    path: 'coins',
    component: WalletComponent
  },
  {
    path: 'claims',
    component: SupportComponent
  },
  {
    path: 'contact-admin',
    component: SupportComponent
  },
  {
    path: 'history',
    component: ComingSoonFeatureComponent
  },
  {
    path: 'subscribers',
    component: ComingSoonFeatureComponent
  },
  {
    path: 'following',
    component: ComingSoonFeatureComponent
  },
  {
    path: 'banned',
    component: ComingSoonFeatureComponent
  }



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ExtraPagesRoutingModule { }
