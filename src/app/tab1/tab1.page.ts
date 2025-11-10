import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [CommonModule,FormsModule,IonicModule ]})
export class Tab1Page implements OnInit{


  articles: any[] = [];
  errorMessage: string = '';
  login: string = ''; 
  password: string = '';  
  showFavoris: boolean = false; 
  searchTerm: string = '';


  constructor(private router: Router) {}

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
    this.loadArticles();
  }
  
  
  loadArticles() {
    const url = `https://sebastien-thon.fr/prince/index.php?login=${this.login}&mdp=${this.password}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.erreur) {
          this.errorMessage = data.erreur;
        } else {
          this.articles = data.articles || [];
          console.log('Articles chargés:', this.articles);
  
          // Récupérer les favoris 
          const favoris = JSON.parse(localStorage.getItem('favoris') || '[]');
          // Ajouter un champ favori à chaque article
          this.articles.forEach(article => {
            article.favori = favoris.includes(article.id);
          });
        }
      })
      .catch(error => console.error('Erreur de chargement', error));
  }
  
  // Retourne articles favoris
  getFavoris() {
    const favoris = JSON.parse(localStorage.getItem('favoris') || '[]');
    return this.articles.filter(article => favoris.includes(article.id));
  }

  toggleFavori(article: any) {
    // Récupérer les favoris actuels
    let favoris = JSON.parse(localStorage.getItem('favoris') || '[]');
    const articleIndex = favoris.indexOf(article.id);

    if (articleIndex === -1) {
      // Ajoute aux favoris
      favoris.push(article.id);
      article.favori = true;
    } else {
      // Retire des favoris
      favoris.splice(articleIndex, 1);
      article.favori = false;
    }

    // Sauvegarde des favoris
    localStorage.setItem('favoris', JSON.stringify(favoris));
  }

  handleRefresh(event: CustomEvent) {
    setTimeout(() => {
      this.loadArticles();
      (event.target as HTMLIonRefresherElement).complete();
    }, 2000);
  }

  getFilteredArticles() {
    const term = this.searchTerm.toLowerCase();
    return this.articles.filter(article => 
      article.titre.toLowerCase().includes(term) || article.texte.toLowerCase().includes(term)
    );
  }

  onSearch() {
    console.log('Recherche pour:', this.searchTerm);
  }
}