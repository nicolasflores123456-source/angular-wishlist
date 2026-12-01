import { Component, Input } from '@angular/core';

import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { provideMockStore } from '@ngrx/store/testing';

import { DestinoDetalle } from './destino-detalle';

import {
  MapComponent,
  MarkerComponent
} from 'ngx-mapbox-gl';

// Simulación del mapa para evitar inicializar WebGL.
@Component({
  selector: 'mgl-map',
  standalone: true,
  template: '<ng-content></ng-content>'
})
class MockMapComponent {

  @Input() zoom: number | number[] = 11;

  @Input() center: [number, number] = [2.1734, 41.3851];

  @Input() style: string = '';

}

// Simulación del marcador.
@Component({
  selector: 'mgl-marker',
  standalone: true,
  template: '<ng-content></ng-content>'
})
class MockMarkerComponent {

  @Input() lngLat: [number, number] = [2.1734, 41.3851];

}

describe('DestinoDetalle', () => {

  let component: DestinoDetalle;
  let fixture: ComponentFixture<DestinoDetalle>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [DestinoDetalle],

      providers: [
        provideMockStore()
      ]

    })
    .overrideComponent(DestinoDetalle, {

      remove: {
        imports: [
          MapComponent,
          MarkerComponent
        ]
      },

      add: {
        imports: [
          MockMapComponent,
          MockMarkerComponent
        ]
      }

    })
    .compileComponents();

    fixture = TestBed.createComponent(DestinoDetalle);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('debe crear correctamente el componente', () => {

    expect(component).toBeTruthy();

  });

});