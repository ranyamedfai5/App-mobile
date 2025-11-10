import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonCheckbox ,IonButton, IonLabel, IonItem, IonCardContent, IonIcon, IonCardTitle, IonTabButton, IonCardHeader, IonCard, IonInput} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/standalone';



@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonItem, CommonModule,
    IonIcon, IonLabel, IonButton, FormsModule,ReactiveFormsModule, IonCardHeader, IonCard,
    IonCardContent, IonTabButton, IonCardTitle, IonInput ,IonCheckbox
  ]
})
export class LoginPage {
  login: string = '';
  password: string = '';
  rememberMe: boolean = false;


  constructor(
    private router: Router,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    const storedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.login = user.login;
      this.password = user.password;
      this.rememberMe = !!localStorage.getItem('user');
    }
  }
  
  async seConnecter() {
    const url = `https://sebastien-thon.fr/prince/index.php?connexion&login=${this.login}&mdp=${this.password}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.resultat === 'OK') {
        const userData = JSON.stringify({ login: this.login, password: this.password });
  
        if (this.rememberMe) {
          localStorage.setItem('user', userData);
        } else {
          sessionStorage.setItem('user', userData);
        }
  
        const currentRoute = this.router.url;
        if (!currentRoute.startsWith('/tabs')) {
          this.router.navigate(['/tabs']);
        }
      } else {
        this.presentToast('Login ou mot de passe incorrect');
      }
    } catch (error) {
      this.presentToast('Erreur de connexion');
      console.error(error);
    }
  }
  
  private async presentToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'top'
    });
    await toast.present();
  }
}//SESSION_STORAGE POUR CE SOUVENIR DE MOI UTILISER POUR LES ARTICLES AUSSI