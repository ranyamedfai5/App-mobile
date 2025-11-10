import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://sebastien-thon.fr/prince/index.php';

  constructor(private router: Router) {}

  async login(login: string, password: string): Promise<boolean> {
    const url = `${this.apiUrl}?connexion&login=${login}&mdp=${password}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.resultat === 'OK') {
        localStorage.setItem('login', login);
        localStorage.setItem('password', password);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Erreur de connexion', error);
      return false;
    }
  }

  logout() {
    localStorage.removeItem('login');
    localStorage.removeItem('password');
    this.router.navigate(['/login']);
  }
}
