// Documentação: Este componente busca e exibe o ranking dos bruxos.
// A lógica é muito direta: no momento da inicialização (ngOnInit),
// ele chama o endpoint de ranking da API e armazena o resultado.
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Witcher } from '../models';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ranking.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RankingComponent implements OnInit {
  private apiService = inject(ApiService);
  
  ranking = signal<Witcher[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.apiService.getRanking().subscribe({
      next: (data: Witcher[]) => {
        this.ranking.set(data);
      },
      error: (err: any) => {
        this.errorMessage.set('Could not load the ranking. The server might be unavailable.');
        console.error(err);
      }
    });
  }
}