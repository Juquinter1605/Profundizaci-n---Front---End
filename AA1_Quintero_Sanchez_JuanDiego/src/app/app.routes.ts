import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { MovieDetail } from './pages/movie-detail/movie-detail';

export const routes: Routes = [
	{ path: '', component: Home },
	{ path: 'contact', component: Contact },
	{ path: 'movie/:id', component: MovieDetail },
	{ path: '**', redirectTo: '' }
];
