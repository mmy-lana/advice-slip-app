import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/advice-generator/advice-generator.component').then(
        (m) => m.AdviceGeneratorComponent
      )
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./features/favorite-list/favorite-list.component').then(
        (m) => m.FavoriteListComponent
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];