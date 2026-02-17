import { Route } from '@angular/router';

import { WelcomeScreenComponent } from './welcome-screen/welcome-screen.component';

export const appRoutes: Route[] = [
  {
    path: 'my_remote_app_b',
    loadChildren: () =>
      import('my_remote_app_b/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'my_remote_app_a',
    loadChildren: () =>
      import('my_remote_app_a/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: WelcomeScreenComponent,
  },
];
