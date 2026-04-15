import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

// Login Auth
import { environment } from '../../../environments/environment';
import { AuthenticationService } from '../../core/services/auth.service';
import { AuthfakeauthenticationService } from '../../core/services/authfake.service';
import { first } from 'rxjs/operators';
import { ToastService } from './toast-service';
import { Store } from '@ngrx/store';
import { login } from 'src/app/store/Authentication/authentication.actions';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false
})

/**
 * Login Component
 */
export class LoginComponent implements OnInit {

  // Login Form
  loginForm!: UntypedFormGroup;
  submitted = false;
  fieldTextType!: boolean;
  error = '';
  returnUrl!: string;

  toast!: false;

  // set the current year
  year: number = new Date().getFullYear();

  constructor(private formBuilder: UntypedFormBuilder, private authenticationService: AuthenticationService, private router: Router,
    private authFackservice: AuthfakeauthenticationService, private route: ActivatedRoute, public toastService: ToastService,
    private store: Store) {
  }

  ngOnInit(): void {
    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (user.role) {
      this.redirectToRoleDashboard(user.role);
    }
    /**
     * Form Validation
     */
    this.loginForm = this.formBuilder.group({
      email: ['candidate@themesbrand.com', [Validators.required, Validators.email]],
      password: ['123456', [Validators.required]],
    });
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }

onSubmit() {
    this.submitted = true;

    // Debug log
    console.log('=== FORM SUBMITTED ===');
    console.log('Form email:', this.f['email'].value);
    console.log('Form password:', this.f['password'].value);
    console.log('Environment defaultauth:', environment.defaultauth);

    // stop here if form is invalid
    if (this.loginForm.invalid) {
        console.log('Form is invalid');
        return;
    }

    // Use fake authentication (local)
    if (environment.defaultauth === 'fakebackend') {
        console.log('Using fake backend');
        this.authFackservice.login(this.f['email'].value, this.f['password'].value)
            .pipe(first())
            .subscribe({
                next: (data) => {
                    console.log('Login success, navigating to dashboard');
                    if (data.role === 'admin') {
                        this.router.navigate(['/dashboards/admin']);
                    } else if (data.role === 'annonceur') {
                        this.router.navigate(['/dashboards/annonceur']);
                    } else if (data.role === 'visiteur') {
                        this.router.navigate(['/dashboards/visiteur']);
                    } else {
                        this.router.navigate(['/']);
                    }
                },
                error: (error) => {
                    console.log('Login error:', error);
                    this.error = error?.error || 'Invalid email or password';
                    this.toastService.show(this.error, { classname: 'bg-danger text-white', delay: 15000 });
                }
            });
    } 
    else if (environment.defaultauth === 'firebase') {
        console.log('Using firebase');
        this.authenticationService.login(this.f['email'].value, this.f['password'].value)
            .subscribe({
                next: (res: any) => {
                    console.log('Firebase login success');
                    if (res.role === 'admin') {
                        this.router.navigate(['/dashboards/admin']);
                    } else if (res.role === 'annonceur') {
                        this.router.navigate(['/dashboards/annonceur']);
                    } else if (res.role === 'visiteur') {
                        this.router.navigate(['/dashboards/visiteur']);
                    } else {
                        this.router.navigate(['/']);
                    }
                },
                error: (error) => {
                    console.log('Firebase login error:', error);
                    this.error = error ? error : '';
                    this.toastService.show(this.error, { classname: 'bg-danger text-white', delay: 15000 });
                }
            });
    }
}

private redirectToRoleDashboard(role: string) {
    if (role === 'admin') {
        this.router.navigate(['/dashboards/admin']);
    } else if (role === 'annonceur') {
        this.router.navigate(['/dashboards/annonceur']);
    } else if (role === 'visiteur') {
        this.router.navigate(['/dashboards/visiteur']);
    }
}

  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }
}