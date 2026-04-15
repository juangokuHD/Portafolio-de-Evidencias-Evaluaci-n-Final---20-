import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FirebaseService } from './servicios/firebase.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  lista: any[] = [];

  constructor(private firebase: FirebaseService) {
    this.cargarDatos();
  }

  async cargarDatos() {
    try {
      this.lista = await this.firebase.obtenerDocumentos("inventario-prueba");
    } catch (error) {
      console.error('Error al cargar datos:', error);
    }
  }

  async agregar() {
    try {
      await this.firebase.agregarDocumento("inventario-prueba", {
        mensaje: "Conexión exitosa Angular + Firebase",
        fecha: new Date().toISOString()
      });
      await this.cargarDatos();  
    } catch (error) {
      console.error('Error al agregar documento:', error);
    }
  }
}