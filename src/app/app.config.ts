import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideExperimentalWebMcpForms } from '@angular/forms/signals';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideExperimentalWebMcpForms(),
    provideRouter([
      {
        path: 'simple',
        loadComponent: () => import('./simple/simple').then((m) => m.App),
      },
      {
        path: 'form',
        loadComponent: () => import('./forms/form').then((m) => m.UserRegistration),
      }
    ])
  ]
};
