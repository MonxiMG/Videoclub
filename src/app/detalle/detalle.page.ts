import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PeliculasService } from '../services/peliculas';  // 👈 ojo al nombre del fichero

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: false,
})
export class DetallePage implements OnInit {

  pelicula: any;

  constructor(
    private route: ActivatedRoute,
    private peliculasService: PeliculasService
  ) {}

  ngOnInit() {
    const idStr = this.route.snapshot.paramMap.get('id');
    const id = idStr ? parseInt(idStr, 10) : NaN;

    console.log(idStr); // para comprobar (como en 3.4)

    if (!Number.isNaN(id)) {
      this.pelicula = this.peliculasService.getPelicula(id);
    }
  }

  posterPath(p: any): string {
    return `assets/image/${p.poster}`;
  }
}
