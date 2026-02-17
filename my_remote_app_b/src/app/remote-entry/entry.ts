import { Component } from '@angular/core';
import { AppComponent } from './app/app.component';

@Component({
  imports: [AppComponent],
  selector: 'app-b-remote-app-b-entry',
  template: `<app-b-app-component />`,
})
export class RemoteEntry {}
