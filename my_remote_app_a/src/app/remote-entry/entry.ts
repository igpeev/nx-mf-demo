import { Component } from '@angular/core';
import { AppComponent } from './app/app.component';

@Component({
  imports: [AppComponent],
  selector: 'app-a-remote-app-a-entry',
  template: `<app-a-app-component/>`,
})
export class RemoteEntry {}
