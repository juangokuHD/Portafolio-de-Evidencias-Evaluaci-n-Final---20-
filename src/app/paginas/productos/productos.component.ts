import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../servicios/productos.service';
import { Producto, CategoriaProducto } from '../../modelos/producto.model';
import emailjs from 'emailjs-com';

enum EstadoFormulario {
  Creando = 'CREANDO',
  Editando = 'EDITANDO',
  Inactivo = 'INACTIVO'
}

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  estado: EstadoFormulario = EstadoFormulario.Inactivo;
  producto: Producto = this.productoVacio();
  categorias = Object.values(CategoriaProducto);

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.resetFormulario();
    this.cargarProductos();
  }

  resetFormulario() {
    this.producto = {
      nombre: '',
      descripcion: '',
      precio: 0,
      categoria: CategoriaProducto.Electronica,
      fechaCreacion: new Date().toISOString()
    };
    this.estado = EstadoFormulario.Creando;
  }

  productoVacio(): Producto {
    return {
      nombre: '',
      descripcion: '',
      precio: 0,
      categoria: CategoriaProducto.Electronica,
      fechaCreacion: new Date().toISOString()
    };
  }

  async cargarProductos() {
    this.productos = await this.productosService.obtenerProductos();
  }

  async guardarProducto() {
    if (this.estado === EstadoFormulario.Inactivo) {
      window.alert('△ No hay ninguna operación activa.');
      return;
    }

    const confirmar =
      this.estado === EstadoFormulario.Editando
        ? window.confirm('¿Deseas ACTUALIZAR este producto?')
        : window.confirm('¿Deseas GUARDAR este producto?');

    if (!confirmar) return;

    if (this.estado === EstadoFormulario.Creando) {
      await this.productosService.crearProducto(this.producto);
      window.alert(' Producto guardado correctamente');
      this.enviarCorreo(this.producto, 'Registro');
    }

    if (this.estado === EstadoFormulario.Editando && this.producto.id) {
      await this.productosService.actualizarProducto(this.producto.id, this.producto);
      window.alert(' Producto actualizado correctamente');
      this.enviarCorreo(this.producto, 'Actualización');
    }

    this.estado = EstadoFormulario.Inactivo;
    this.resetFormulario();
    await this.cargarProductos();
  }

  editarProducto(producto: Producto) {
    this.producto = { ...producto };
    this.estado = EstadoFormulario.Editando;
  }

  async eliminarProducto(id?: string) {
    if (!id) return;
    await this.productosService.eliminarProducto(id);
    this.cargarProductos();
  }

  cancelar() {
    if (this.estado === EstadoFormulario.Inactivo) return;
    this.resetFormulario();   // ← Mejorado
  }

  // ==================== NUEVO MÉTODO ====================
    abrirListaNuevaVentana() {
    window.open('/assets/lista-productos.html', '_blank');
  }
  // =====================================================

  enviarCorreo(producto: Producto, accion: string) {
    emailjs.send(
      'service_t0xni26',
      'template_wn6qepi',
      {
        nombre: producto.nombre,
        precio: producto.precio,
        categoria: producto.categoria,
        accion: accion
      },
      'VvhhRN1OHLIEFIoakedU1'
    );
  }

  contactarPorWhatsapp(producto: Producto) {
    const mensaje = `Producto: ${producto.nombre}
Precio: ${producto.precio}
Categoría: ${producto.categoria}`;
    const url = `https://wa.me/4494188530?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  }

  compartirFacebook(producto: Producto) {
    const texto = `Producto ${producto.nombre} disponible por ${producto.precio}`;
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(texto)}`,
      '_blank'
    );
  }

  compartirTwitter(producto: Producto) {
    const texto = `Producto ${producto.nombre} disponible por ${producto.precio}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}`,
      '_blank'
    );
  }
}