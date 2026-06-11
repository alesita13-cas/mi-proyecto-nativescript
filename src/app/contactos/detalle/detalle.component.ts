import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { ContactosService } from '../contactos.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.css']
})
export class DetalleComponent implements OnInit {

  contacto: any;

  constructor(
    private contactosService: ContactosService,
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.contacto = this.contactosService.getContacto(+params['id']);
    });
  }

  goBack() {
    this.routerExtensions.back();
  }
}