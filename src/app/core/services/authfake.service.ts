import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from 'src/app/store/Authentication/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthfakeauthenticationService {

    private currentUserSubject: BehaviorSubject<User>;
    public currentUser: Observable<User>;

    // Mock users database
    private users = [
        {
            id: 1,
            email: 'admin@themesbrand.com',
            password: '123456',
            token: 'fake-jwt-token-admin-' + Date.now(),
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin'
        },
        {
            id: 2,
            email: 'user@themesbrand.com',
            password: '123456',
            token: 'fake-jwt-token-user-' + Date.now(),
            firstName: 'Regular',
            lastName: 'User',
            role: 'user'
        },
        {
            id: 3,
            email: 'candidate@themesbrand.com',
            password: '123456',
            token: 'fake-jwt-token-candidate-' + Date.now(),
            firstName: 'Candidate',
            lastName: 'Test',
            role: 'candidate'
        },
        {
            id: 4,
            email: 'annonceur@bigdeals.com',
            password: '123456',
            token: 'fake-jwt-token-annonceur-' + Date.now(),
            firstName: 'Annonceur',
            lastName: 'BigDeals',
            role: 'annonceur'
        },
        {
            id: 5,
            email: 'visiteur@bigdeals.com',
            password: '123456',
            token: 'fake-jwt-token-visiteur-' + Date.now(),
            firstName: 'Visiteur',
            lastName: 'BigDeals',
            role: 'visiteur'
        }

    ];

    constructor(private http: HttpClient) {
        const storedUser = sessionStorage.getItem('currentUser');
        this.currentUserSubject = new BehaviorSubject<User>(storedUser ? JSON.parse(storedUser) : null);
        this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): User {
        return this.currentUserSubject.value;
    }

    login(email: string, password: string): Observable<any> {
        // Debug logs
        console.log('=== LOGIN ATTEMPT ===');
        console.log('Email received:', email);
        console.log('Password received:', password);
        console.log('Available users:', this.users.map(u => ({ email: u.email, password: u.password })));
        
        // Find user in mock database
        const user = this.users.find(u => u.email === email && u.password === password);
        
        console.log('User found:', user ? 'YES' : 'NO');
        
        if (user) {
            console.log('User details:', user);
            const authenticatedUser = {
                id: user.id,
                email: user.email,
                token: user.token,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
                status: 'success'
            };
            
            sessionStorage.setItem('toast', 'true');
            sessionStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
            sessionStorage.setItem('token', user.token);
            this.currentUserSubject.next(authenticatedUser as User);
            
            console.log('Login successful!');
            return of(authenticatedUser).pipe(delay(500));
        }
        
        console.log('Login failed - user not found');
        return throwError(() => ({ 
            error: 'Invalid email or password',
            status: 'error'
        })).pipe(delay(500));
    }

    logout() {
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('toast');
        this.currentUserSubject.next(null!);
    }
}