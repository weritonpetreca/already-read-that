import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Ativa o Zone.js para detecção de mudanças
    provideZoneChangeDetection({ eventCoalescing: true }),

    // 2. Fornece as rotas para a aplicação
    provideRouter(routes),

    // 3. Fornece o HttpClient para requisições de API
    provideHttpClient(withInterceptorsFromDi())
  ]
};