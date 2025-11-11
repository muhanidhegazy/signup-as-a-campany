
// import { Component } from '@angular/core';
// import { SignupComponent } from './signup/signup/signup.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [SignupComponent],
//   template: `<app-signup></app-signup>`
// })
// export class AppComponent {}
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TranslateModule],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent {}
