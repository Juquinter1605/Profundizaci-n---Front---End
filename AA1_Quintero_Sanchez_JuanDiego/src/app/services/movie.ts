import { Injectable } from '@angular/core';

export interface MovieItem {
  id: number;
  titulo: string;
  anio: number;
  genero: string;
  descripcion: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private peliculas: MovieItem[] = [
    {
      id: 1,
      titulo: 'Rush: Pasión y Gloria',
      anio: 2013,
      genero: 'Acción, Biografía, Deportes',
      descripcion: 'Basada en la rivalidad real entre los pilotos James Hunt y Niki Lauda en la Fórmula 1 durante los años 70.',
      imagen: 'rush.jpg'
    },
    {
      id: 2,
      titulo: 'Ford vs Ferrari',
      anio: 2019,
      genero: 'Drama, Automovilismo',
      descripcion: 'La intensa rivalidad entre Ford y Ferrari en la carrera de Le Mans de 1966.',
      imagen: 'fordvsferrari.jpg'
    },
    {
      id: 3,
      titulo: 'Senna',
      anio: 2010,
      genero: 'Documental, Deportes',
      descripcion: 'Documental sobre la vida del legendario piloto brasileño Ayrton Senna.',
      imagen: 'senna.jpg'
    }
  ];

  getAll(): MovieItem[] {
    return [...this.peliculas];
  }

  getById(id: number): MovieItem | undefined {
    return this.peliculas.find(p => p.id === id);
  }

  filter(title: string, genre: string): MovieItem[] {
    const text = (title || '').toLowerCase();
    return this.peliculas.filter(p => {
      const matchText = p.titulo.toLowerCase().includes(text);
      const matchGenre = !genre || p.genero.includes(genre);
      return matchText && matchGenre;
    });
  }
}
