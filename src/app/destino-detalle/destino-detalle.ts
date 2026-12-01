import { Component, inject } from '@angular/core';

import {
  MapComponent,
  MarkerComponent
} from 'ngx-mapbox-gl';

import { DestinosApiClient } from '../destinos-api-client';
import { DestinosApiClientViejo } from '../destinos-api-client-viejo';
import { DestinosApiClientDecorated } from '../destinos-api-client-decorated';

import { APP_CONFIG, APP_CONFIG_VALUE } from '../app-config';

@Component({
  selector: 'app-destino-detalle',
  standalone: true,
  imports: [
    MapComponent,
    MarkerComponent
  ],
  providers: [
    {
      provide: APP_CONFIG,
      useValue: APP_CONFIG_VALUE
    },
    {
      provide: DestinosApiClient,
      useClass: DestinosApiClientDecorated
    },
    {
      provide: DestinosApiClientViejo,
      useExisting: DestinosApiClient
    }
  ],
  templateUrl: './destino-detalle.html',
  styleUrl: './destino-detalle.css'
})
export class DestinoDetalle {

  private apiActual = inject(DestinosApiClient);
  private apiVieja = inject(DestinosApiClientViejo);

  // Coordenadas de Barcelona: longitud, latitud
  coordenadas: [number, number] = [2.1734, 41.3851];

  zoom = 11;

  estiloMapa = 'mapbox://styles/mapbox/streets-v12';

  mostrarMensaje(): void {
    alert('¡Bienvenido a Barcelona! Has seleccionado el marcador.');
  }

  constructor() {
    console.log(
      '¿Ambos servicios utilizan la misma instancia?',
      this.apiActual === this.apiVieja
    );

    console.log(
      '¿Se utiliza el servicio decorado?',
      this.apiActual instanceof DestinosApiClientDecorated
    );
  }
}