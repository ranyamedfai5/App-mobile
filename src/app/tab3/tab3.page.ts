import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
//import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { IonicModule } from '@ionic/angular';
/*import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent 
} from '@ionic/angular/standalone';
*/
@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [CommonModule,FormsModule,IonicModule,ExploreContainerComponent],
})
export class Tab3Page implements OnInit {
  

   constructor(private router: Router) {}
   dates:any;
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
      this.loadDate();
    }
  
    loadDate() {
      const url = `https://sebastien-thon.fr/prince/index.php?login=${this.login}&mdp=${this.password}`;
      fetch(url)
        .then((response) => response.json())
        .then((data) => {
          console.log('Données reçues:', data);
          if (data.erreur) {
            this.errorMessage = data.erreur;
          } else {
           
            this.dates = data.galeries || [];
          }
        })
       
        
    }

    handleRefresh(event: CustomEvent) {
      setTimeout(() => {
        this.loadDate();
        (event.target as HTMLIonRefresherElement).complete();
      }, 2000);
    }
  
}
