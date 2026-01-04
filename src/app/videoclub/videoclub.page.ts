import { Component, OnInit } from '@angular/core';
//import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

//Para el servicio  Ejer 4 datos locales
//import { PeliculasService, Pelicula } from '../services/peliculas';

//PAra el ejercicio 6 - desde datos externos
import { PeliculasAPIService } from '../services/peliculas-api';


// Esto es para usar el json de assets
/* interface Pelicula {
  title: string;
  year: string; // El json dado es con texto
  director: string;
  poster: string;
  synopsis: string;
} */

@Component({
  selector: 'app-videoclub',
  templateUrl: './videoclub.page.html',
  styleUrls: ['./videoclub.page.scss'],
  standalone: false,
})
export class VideoclubPage implements OnInit {

 /* peliculas: Pelicula[] = [];

  constructor(private http: HttpClient, private router: Router) {}


  ngOnInit() {
    console.log('ngOnInit VideoclubPage');

    this.http.get<Pelicula[]>('assets/data/lista_peliculas.json')
      .subscribe({
        next: (data) => {
          console.log('JSON cargado VideoclubPage', data);
          this.peliculas = data ?? [];
        },
        error: (e) => console.error('No se pudo cargar el JSON', e),
      });
  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter VideoclubPage');
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter VideoclubPage');
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave VideoclubPage');
  }

  ionViewDidLeave() {
    console.log('ionViewDidLeave VideoclubPage');
  }

  ionViewWillUnload() {
    console.log('ionViewWillUnload VideoclubPage');
  }

  posterPath(p: Pelicula): string {
    return `assets/image/${p.poster}`;
  }

  verPaginaDetalle(id: number): void {
    this.router.navigate(['/detalle', id]);
  } 




  listaPeliculas: Pelicula[] = [];

  constructor(private peliculasService: PeliculasService,
              private router: Router) {
    this.listaPeliculas = this.peliculasService.getPeliculas();
    //this.listaPeliculas = [];    PRUEBA LISTA VACIA         
  }

  ngOnInit() {}

  verPaginaDetalle(id: number): void {
    this.router.navigate(['/detalle', id]);
  }

  posterPath(p: Pelicula): string {
    return `assets/image/${p.poster}`;
  } */

  listaPeliculas: any[] = [];

  /* Para cambio de vista */
  modoLista: boolean = true;

      constructor(
      private peliculasAPIService: PeliculasAPIService,
      private router: Router
    ) {}
  
    ngOnInit() {
      this.peliculasAPIService.getPeliculas().subscribe(
        (result: any) => {
          this.listaPeliculas = result;
        },
        (err: any) => {
          console.log(err);
        }
      );
    }
  
    cambiarVista(): void {
      this.modoLista = !this.modoLista;
    }
  
    verPaginaDetalle(id: any): void {
      this.router.navigate(['/detalle', id]);
    } 
}


