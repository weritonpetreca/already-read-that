// Documentação: O "cérebro" do nosso componente de login.
// Ele injeta (recebe) nosso ApiService para falar com o backend e o Router para navegar para outras páginas.
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { ApiService } from "../services/api.service";
import { Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Witcher } from "../models";

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],
    templateUrl: './login.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
    private apiService = inject(ApiService);
    private router = inject(Router);

    // Um objeto para guardar os dados do formulário, conectado via [(ngModel)]
    credentials = { name: '', password: '' };
    errorMessage = signal('');

    onLogin(): void {
        if (!this.credentials.name || !this.credentials.password) {
            this.errorMessage.set('Please provide both name and password.');
            return;
        }

        // Chamamos o método login do nosso serviço, passando as credenciais.
        // O .subscribe() "escuta" a resposta da API.
        this.apiService.login(this.credentials).subscribe({
            next: (witcher: Witcher) => {
                // Se a API retornar sucesso (status 200 OK):
                // 1. Guardamos o ID do bruxo no localStorage do navegador para usar depois.
                localStorage.setItem('witcherId', String(witcher.id));
                // 2. Usamos o Router para navegar para a página '/books'.
                this.router.navigate(['/books']);        
            },
            error: (err) => {
                // Se a API retornar um erro (como o 401 Unauthorized que configuramos):
                this.errorMessage.set("Invalid name or password. Try again.");
                console.error('Login failed:', err);
            }
        });

    }
}