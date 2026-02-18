import { Route } from '@angular/router';
// import { loadRemoteModule } from '@nx/angular/mf';
// import { loadRemoteModule } from '@angular-architects/module-federation';
import { getInstance } from '@module-federation/enhanced/runtime';

import { WelcomeScreenComponent } from './welcome-screen/welcome-screen.component';

export const appRoutes: Route[] = [
  {
    // "external" remote
    path: 'my_remote_app_a',
    // loadChildren: () => import('my_remote_app_a/Routes').then((m) => m!.remoteRoutes), // "local" remote
    loadChildren: () =>
      getInstance()
        ?.loadRemote<any>('my_remote_app_a/Routes')
        .then((m) => m.remoteRoutes) ??
      Promise.reject('Federation instance not found'),
  },
  {
    // "local" remote
    path: 'my_remote_app_b',
    loadChildren: () =>
      import('my_remote_app_b/Routes').then((m) => m!.remoteRoutes),
    // legacy
    // loadChildren: () =>
    //   loadRemoteModule({
    //     type: 'module',
    //     remoteEntry: 'http://localhost:4202/remoteEntry.js', // Direct URL
    //     exposedModule: './Routes'
    //   }).then(m => m.remoteRoutes
    // *******************
    // loadChildren: () =>
    //   getInstance()
    //     .loadRemote<any>('my_remote_app_b/Routes')
    //     .then(m => m.remoteRoutes)
  },
  {
    path: '',
    component: WelcomeScreenComponent,
  },
];
