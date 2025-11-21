
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService, MovieItem } from '../../services/movie';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.scss'],
})
export class MovieDetail implements OnInit {
  pelicula?: MovieItem;
  comentarios: string[] = [];
  nuevoComentario = '';

  constructor(private route: ActivatedRoute, private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id')) || null;
    if (id) {
      this.pelicula = this.movieService.getById(id);
      this.loadComentarios();
    }
  }

  volver() {
    this.router.navigate(['/']);
  }

  loadComentarios() {
    if (!this.pelicula) return;
    const clave = `comentarios_${this.pelicula.id}`;
    this.comentarios = JSON.parse(localStorage.getItem(clave) || '[]');
  }

  comentar() {
    if (!this.pelicula) return;
    const texto = (this.nuevoComentario || '').trim();
    if (!texto) return;
    const clave = `comentarios_${this.pelicula.id}`;
    this.comentarios.push(texto);
    localStorage.setItem(clave, JSON.stringify(this.comentarios));
    this.nuevoComentario = '';
  }
}
