import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { initializeApp } from "firebase/app";
import { environment } from './environments/environment';

import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

// Inicializar Firebase antes de arrancar la app
initializeApp(environment.firebaseConfig);
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes)
  ]
})
.catch(err => console.error(err));
