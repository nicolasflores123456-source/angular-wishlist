import { Component, OnDestroy } from '@angular/core';

import {
  NgFor,
  AsyncPipe,
  KeyValuePipe
} from '@angular/common';

import { Store } from '@ngrx/store';

import { Observable, Subscription } from 'rxjs';

import { DestinoViaje as DestinoViajeComponent } from '../destino-viaje/destino-viaje';

import { DestinoViaje } from '../models/destino-viaje.models';

import { FormDestinoViaje } from '../form-destino-viaje/form-destino-viaje';

import { DestinosApiClient } from '../destinos-api-client';

import {
  resetVotes
} from '../models/destinos-viajes.actions';

import {
  DestinosViajesState
} from '../models/destinos-viajes-state.model';

import {
  TrackingState
} from '../models/tracking.reducer';

interface AppState {
  destinos: DestinosViajesState;
  tracking: TrackingState;
}

@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [
    DestinoViajeComponent,
    NgFor,
    FormDestinoViaje,
    AsyncPipe,
    KeyValuePipe
  ],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css'
})
export class ListaDestinos implements OnDestroy {

  updates: string[] = [];

  destinosSeleccionados: string[] = [];

  destinoFavorito: string = '';

  destinos: DestinoViaje[] = [];

  contadores$: Observable<Record<string, number>>;

  private suscripciones = new Subscription();

  constructor(
    private destinosApiClient: DestinosApiClient,
    private store: Store<AppState>
  ) {

    // Contadores reactivos de clics

    this.contadores$ = this.store.select(
      estado => estado.tracking.contadores
    );

    // Seguimiento del favorito

    this.suscripciones.add(

      this.store.select(
        estado => estado.destinos.favorito
      ).subscribe(favorito => {

        if (favorito !== null) {

          this.destinoFavorito = favorito.nombre;

          this.updates.push(
            'Se ha elegido a ' + favorito.nombre
          );

        } else {

          this.destinoFavorito = '';

        }

      })

    );

    // Actualización de destinos

    this.suscripciones.add(

      this.store.select(
        estado => estado.destinos.items
      ).subscribe(destinos => {

        this.destinos = destinos;

        console.log(
          'Listado actualizado desde NgRx:',
          destinos
        );

      })

    );

  }

  agregar(destino: DestinoViaje): void {

    this.destinosApiClient.agregar(destino);

    this.updates.push(
      'Se ha agregado ' + destino.nombre
    );

  }

  seleccionarDestino(nombre: string): void {

    this.destinoFavorito = nombre;

    this.destinosSeleccionados.push(nombre);

    const destino = this.destinos.find(
      d => d.nombre === nombre
    );

    if (destino) {

      this.destinosApiClient.elegir(destino);

    }

    console.log(
      'Destino seleccionado:',
      nombre
    );

  }

  eliminarDestino(nombre: string): void {

    this.destinosApiClient.eliminar(nombre);

    this.destinosSeleccionados =
      this.destinosSeleccionados.filter(
        destino => destino !== nombre
      );

    if (this.destinoFavorito === nombre) {

      this.destinoFavorito = '';

    }

    console.log(
      'Destino eliminado:',
      nombre
    );

  }

  reiniciarVotos(): void {

    this.store.dispatch(
      resetVotes()
    );

    this.updates.push(
      'Se han reiniciado todos los votos'
    );

  }

  ngOnDestroy(): void {

    this.suscripciones.unsubscribe();

  }

}