import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService, MovieItem } from '../../services/movie';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home implements OnInit {
  peliculas: MovieItem[] = [];
  filtradas: MovieItem[] = [];
  busqueda = '';
  genero = '';

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.peliculas = this.movieService.getAll();
    this.filtradas = [...this.peliculas];
  }

  filtrar() {
    this.filtradas = this.movieService.filter(this.busqueda, this.genero);
  }

  verDetalles(id: number) {
    this.router.navigate(['/movie', id]);
  }
}
