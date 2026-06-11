import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ContactosService {

  private contactos = [
    { id: 1, nombre: 'Ana García', telefono: '9999-1111' },
    { id: 2, nombre: 'Carlos López', telefono: '9999-2222' },
    { id: 3, nombre: 'María Martínez', telefono: '9999-3333' },
    { id: 4, nombre: 'José Hernández', telefono: '9999-4444' }
  ];

  getContactos() {
    return this.contactos;
  }

  getContacto(id: number) {
    return this.contactos.find(c => c.id === id);
  }
}