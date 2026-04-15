import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss'],
  standalone: false
})
export class VerificationComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  verificationStatus = {
    patente: 'not-started', // not-started, pending, approved
    identity: 'not-started'
  };

  constructor() { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Pages' },
      { label: 'Vérification Profil', active: true }
    ];
  }

  submitVerification(type: 'patente' | 'identity') {
    this.verificationStatus[type] = 'pending';
    // Simulate API call
    setTimeout(() => {
        // You can change this to 'approved' for demo purposes
    }, 2000);
  }

}
