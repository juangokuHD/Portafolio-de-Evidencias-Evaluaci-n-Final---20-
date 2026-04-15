import { TestBed } from '@angular/core/testing';
import { ProductosService } from './productos.service';   // ← Corrección aquí

describe('ProductosService', () => {                     // ← Mejor nombre del test
  let service: ProductosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductosService);         // ← Corrección aquí
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});