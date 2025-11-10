import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
//import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
/*import {
  
  IonIcon,
  IonTab,
  IonTabBar,
  IonTabButton,
  IonTabs,IonImg,IonRow,IonGrid,IonCardContent,IonCardTitle,IonCardHeader,IonList,IonItem,IonCard

} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';*/

  
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonicModule,CommonModule,],
})
export class Tab2Page implements OnInit{

  constructor(private router: Router) {}
  galleries: any[] = [];
  errorMessage: string = '';
  login: string = '';
  password: string = '';
  

  ngOnInit() {
    const storedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.login = user.login;
      this.password = user.password;
    } else {
     
      this.router.navigate(['/login']);
      return;  
    }
    this.loadGallerie();
  }

  loadGallerie() {
    const url = `https://sebastien-thon.fr/prince/index.php?login=${this.login}&mdp=${this.password}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log('Données reçues:', data);
        if (data.erreur) {
          this.errorMessage = data.erreur;
        } else {
         
          this.galleries = data.galeries || [];
        }
      })
      .catch(error => {
        this.errorMessage = 'Erreur de chargement';
        console.error('Erreur de chargement', error);
      });
  }
  
  handleRefresh(event: CustomEvent) {
    setTimeout(() => {
      this.loadGallerie();
      (event.target as HTMLIonRefresherElement).complete();
    }, 2000);
  }

}
