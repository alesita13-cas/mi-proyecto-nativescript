import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { ContactosRoutingModule } from './contactos-routing.module';
import { ListaComponent } from './lista/lista.component';
import { DetalleComponent } from './detalle/detalle.component';

@NgModule({
  declarations: [
    ListaComponent,
    DetalleComponent
  ],
  imports: [
    NativeScriptCommonModule,
    ContactosRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class ContactosModule { }