import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config'; // Importe a configuração

// Use a configuração para iniciar a aplicação
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));