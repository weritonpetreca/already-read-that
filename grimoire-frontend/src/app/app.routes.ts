import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { BookListComponent } from './book-list/book-list.component';
import { BookDetailComponent } from './book-detail/book-detail.component';
import { ProfileComponent } from './profile/profile.component';
import { RankingComponent } from './ranking/ranking.component';

// Agora todos os imports funcionam!
export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'books', component: BookListComponent },
    { path: 'books/:id', component: BookDetailComponent },
    { path: 'profile', component: ProfileComponent },
    { path: 'ranking', component: RankingComponent },

    // Se a URL for vazia, redirecione para /login.
    { path: '', redirectTo: '/login', pathMatch: 'full'},

    // Opcional: Uma rota "catch-all" para redirecionar URLs inválidas
    { path: '**', redirectTo: '/login' }
];
