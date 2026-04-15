import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-ad',
  templateUrl: './add-ad.component.html',
  styleUrls: ['./add-ad.component.scss'],
  standalone: false
})
export class AddAdComponent implements OnInit {

  breadCrumbItems!: Array<{}>;
  adForm!: UntypedFormGroup;
  submit: boolean = false;
  coinBalance: number = 250;
  adCost: number = 10;

  constructor(private formBuilder: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'E-commerce' },
      { label: 'Ajouter une Annonce', active: true }
    ];

    this.adForm = this.formBuilder.group({
      title: ['', [Validators.required]],
      category: ['', [Validators.required]],
      price: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  get form() {
    return this.adForm.controls;
  }

  onSubmit() {
    this.submit = true;
    if (this.adForm.valid) {
      if (this.coinBalance >= this.adCost) {
        console.log('Ad submitted!', this.adForm.value);
        this.coinBalance -= this.adCost;
        // Logic for success
      } else {
        alert('Solde de Coins insuffisant !');
      }
    }
  }

}
