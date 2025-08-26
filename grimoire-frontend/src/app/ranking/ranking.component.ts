// Documentação: Este componente busca e exibe o ranking dos bruxos.
// A lógica é muito direta: no momento da inicialização (ngOnInit),
// ele chama o endpoint de ranking da API e armazena o resultado.
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-ranking',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ranking.component.html'
})
export class RankingComponent implements OnInit {
  ranking: any[] = [];
  errorMessage = '';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getRanking().subscribe({
      next: (data: any[]) => {
        this.ranking = data;
      },
      error: (err: any) => {
        this.errorMessage = 'Could not load the ranking. The server might be unavailable.';
        console.error(err);
      }
    });
  }
}