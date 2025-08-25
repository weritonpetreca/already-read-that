// Documentação: Este é o componente raiz da nossa aplicação.
// Ele "abraça" todos os outros componentes que são gerenciados pelo roteador.

import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { Router } from "@angular/router";

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    imports: [
        CommonModule,
        RouterModule
    ]
})
export class AppComponent {
    // Didática: A injeção de dependência em ação.
    // Ao declarar o 'Router' como 'public' no construtor, estamos fazendo duas coisas:
    // 1. Pedindo ao Angular para nos dar a instância do serviço de roteamento.
    // 2. Criando uma propriedade pública 'router' na nossa classe, o que nos permite
    //    acessá-la diretamente no nosso template HTML (para verificar a URL atual, por exemplo).
    constructor(public router: Router) {}
    
    // Didática: Esta é a função que será chamada quando o usuário clicar no botão "Sair".
    logout(): void {
        // 1. Removemos a identificação do usuário do armazenamento do navegador.
        //    Isso efetivamente "esquece" quem estava logado.
        localStorage.removeItem('witcherId');
        this.router.navigate(['/login']);
    }
}