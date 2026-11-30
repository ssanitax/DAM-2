import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="app-shell">
      <router-outlet />
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }
      .app-shell {
        height: 100%;
        overflow: hidden;
      }
      .app-shell > *:not(router-outlet) {
        display: block;
        height: 100%;
      }
    `,
  ],
})
export class AppComponent {}
