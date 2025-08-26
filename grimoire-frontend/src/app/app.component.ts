// Documentação: Este é o componente raiz da nossa aplicação.
// Ele "abraça" todos os outros componentes que são gerenciados pelo roteador.

import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NavigationEnd, Router, RouterModule } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { filter } from "rxjs";

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    imports: [
        CommonModule,
        RouterModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
    public router = inject(Router);

    // Cria um signal que rastreia a URL atual de forma reativa.
    private currentUrl = toSignal(
      this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)),
      { initialValue: new NavigationEnd(0, this.router.url, this.router.url) }
    );
  
    // Signal computado para determinar se o cabeçalho deve ser exibido.
    showNav = computed(() => this.currentUrl().urlAfterRedirects !== '/login');

    // Didática: Esta é a função que será chamada quando o usuário clicar no botão "Sair".
    logout(): void {
        // 1. Removemos a identificação do usuário do armazenamento do navegador.
        //    Isso efetivamente "esquece" quem estava logado.
        localStorage.removeItem('witcherId');
        this.router.navigate(['/login']);
    }
}