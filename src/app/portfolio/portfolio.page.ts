import { Component, OnInit } from '@angular/core';

type Actividad = {
  titulo: string;
  desc: string;
  fecha: string;
  enlace?: string; //? no campo obligatorio
};

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  standalone:false,
})
export class PortfolioPage implements OnInit {

  listaTrabajos: Actividad[];

  constructor() { 

    this.listaTrabajos = [
      {
        titulo: 'App Videoclub',
        desc: 'Listado de películas con página de detalle (Ionic + Angular).',
        fecha: '2026',
        enlace: 'https://github.com/MonxiMG/Videoclub'
      },
      {
        titulo: 'App iMoneda',
        desc: 'Cara - Cruz.',
        fecha: '2025',
        enlace: 'https://github.com/MonxiMG/iMoneda'
      },
      {
        titulo: 'Proyecto MME-SOM',
        desc: 'Ejercicios diseñados a unificar ambos módulos',
        fecha: '2025'
      
      }
    ];

  }

  ngOnInit() { console.log('ngOnInit PortfolioPage'); }
  ionViewWillEnter() { console.log('ionViewWillEnter PortfolioPage'); }
  ionViewDidEnter() { console.log('ionViewDidEnter PortfolioPage'); }
  ionViewWillLeave() { console.log('ionViewWillLeave PortfolioPage'); }
  ionViewDidLeave() { console.log('ionViewDidLeave PortfolioPage'); }
  ionViewWillUnload() { console.log('ionViewWillUnload PortfolioPage'); }

  

}
