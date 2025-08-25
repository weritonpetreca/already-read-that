// Documentação: O mapa de navegação da nossa aplicação.
// Cada objeto no array 'routes' define uma URL e o componente que deve ser carregado para ela.

import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { NgModule } from "@angular/core";

const routes: Routes = [
    // Quando a URL for http://localhost:4200/login, carregue o LoginComponent.
    { path: 'login', component: LoginComponent },

    // Se a URL for vazia (a raiz do site), redirecione para /login.
    // pathMatch: 'full' significa que a URL inteira deve estar vazia.
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }