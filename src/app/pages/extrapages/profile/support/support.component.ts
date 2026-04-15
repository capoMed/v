import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-support',
  template: `
    <app-breadcrumbs title="Assistance et Réclamations" [breadcrumbItems]="breadCrumbItems"></app-breadcrumbs>
    <div class="row">
        <div class="col-lg-4">
            <div class="card glass-card border-0 shadow-sm">
                <div class="card-body p-4 text-center">
                    <div class="avatar-md mx-auto mb-4">
                        <div class="avatar-title bg-primary-subtle text-primary rounded-circle fs-2">
                            <i class="ri-customer-service-2-line"></i>
                        </div>
                    </div>
                    <h5>Contacter le Support</h5>
                    <p class="text-muted">Besoin d'aide ? Notre équipe est disponible 24/7 pour vous assister.</p>
                    <button class="btn btn-primary w-100 mb-2">Ouvrir un Chat</button>
                    <button class="btn btn-outline-primary w-100">Envoyer un Email</button>
                </div>
            </div>
            <div class="card glass-card border-0 shadow-sm mt-4">
                <div class="card-body p-4">
                    <h5 class="mb-3">Informations de contact</h5>
                    <div class="d-flex align-items-center mb-3">
                        <i class="ri-mail-line text-muted fs-20 me-2"></i>
                        <span>support&#64;bigdeals.tn</span>
                    </div>
                    <div class="d-flex align-items-center">
                        <i class="ri-phone-line text-muted fs-20 me-2"></i>
                        <span>+216 71 000 000</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-lg-8">
            <div class="card glass-card border-0 shadow-sm">
                <div class="card-header border-0 bg-transparent d-flex justify-content-between">
                    <h5 class="card-title mb-0">Mes Réclamations</h5>
                    <button class="btn btn-danger btn-sm"><i class="ri-add-line me-1"></i> Nouvelle Réclamation</button>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover align-middle mb-0">
                            <thead class="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Sujet</th>
                                    <th>Date</th>
                                    <th>Priorité</th>
                                    <th>Statut</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr *ngFor="let c of claims">
                                    <td>#CL-{{c.id}}</td>
                                    <td class="fw-medium">{{c.subject}}</td>
                                    <td>{{c.date}}</td>
                                    <td><span class="badge" [ngClass]="c.priority === 'Haute' ? 'bg-danger' : 'bg-info'">{{c.priority}}</span></td>
                                    <td><span class="badge bg-warning-subtle text-warning">{{c.status}}</span></td>
                                </tr>
                            </tbody>
                        </table>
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
export class SupportComponent implements OnInit {
  breadCrumbItems = [{ label: 'Assistance' }, { label: 'Réclamations', active: true }];
  claims = [
    { id: '8521', subject: 'Problème de paiement', date: '12 Avril', priority: 'Haute', status: 'En cours' },
    { id: '8520', subject: 'Commande non reçue', date: '10 Avril', priority: 'Moyenne', status: 'En attente' }
  ];
  ngOnInit(): void {}
}
