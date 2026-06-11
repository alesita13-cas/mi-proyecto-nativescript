import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { isAndroid } from '@nativescript/core';
import { ContactosService } from '../contactos.service';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css']
})
export class ListaComponent implements OnInit {

  contactos: any[];
  plataforma: string = '';

  constructor(
    private contactosService: ContactosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit() {
    this.contactos = this.contactosService.getContactos();
    if (isAndroid) {
      this.plataforma = 'Android';
    }
  }

  verDetalle(id: number) {
    this.routerExtensions.navigate(['/contactos/detalle'], {
      queryParams: { id }
    });
  }
}