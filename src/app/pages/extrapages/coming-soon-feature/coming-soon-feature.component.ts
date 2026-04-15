import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-coming-soon-feature',
  template: `
    <app-breadcrumbs [title]="pageTitle" [breadcrumbItems]="breadCrumbItems"></app-breadcrumbs>
    <div class="row">
        <div class="col-lg-12">
            <div class="card glass-card border-0 shadow-sm">
                <div class="card-body p-5 text-center">
                    <lord-icon src="https://cdn.lordicon.com/msoeawqm.json" trigger="loop" colors="primary:#405189,secondary:#0ab39c" style="width:120px;height:120px"></lord-icon>
                    <h3 class="mt-4">Cette fonctionnalité arrive bientôt !</h3>
                    <p class="text-muted fs-15">Nous travaillons dur pour vous apporter <b>{{pageTitle}}</b>. Restez à l'écoute !</p>
                    <div class="mt-4">
                        <button class="btn btn-primary" (click)="goBack()">Retour au Dashboard</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .glass-card {
        background: rgba(255, 255, 255, 0.7) !important;
        backdrop-filter: blur(10px) !important;
        border: 1px solid rgba(255, 255, 255, 0.3) !important;
    }
  `],
  standalone: false
})
export class ComingSoonFeatureComponent implements OnInit {

  pageTitle: string = 'Fonctionnalité';
  breadCrumbItems = [{ label: 'Pages' }, { label: 'Coming Soon', active: true }];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    // We can extract segment to show which page it is
    const path = window.location.pathname.split('/').pop();
    if (path) {
        this.pageTitle = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ');
    }
  }

  goBack() {
    window.history.back();
  }

}
