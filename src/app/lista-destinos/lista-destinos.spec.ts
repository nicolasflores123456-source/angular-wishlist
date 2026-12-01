import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import { provideMockStore } from '@ngrx/store/testing';
import { provideRouter } from '@angular/router';

import { ListaDestinos } from './lista-destinos';

import {
  APP_CONFIG,
  APP_CONFIG_VALUE
} from '../app-config';

import {
  initialDestinosViajesState
} from '../models/destinos-viajes-state.model';

import {
  initialTrackingState
} from '../models/tracking.reducer';

describe('ListaDestinos', () => {

  let component: ListaDestinos;
  let fixture: ComponentFixture<ListaDestinos>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [ListaDestinos],
      providers: [
        provideRouter([]),

        {
          provide: APP_CONFIG,
          useValue: APP_CONFIG_VALUE
        },

        provideMockStore({
          initialState: {
            destinos: {
              ...initialDestinosViajesState,
              items: [],
              favorito: null
            },
            tracking: {
              ...initialTrackingState,
              contadores: {}
            }
          }
        })
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListaDestinos);
    component = fixture.componentInstance;

    await fixture.whenStable();

  });

  it('debe crear correctamente el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe iniciar sin destinos registrados', () => {
    expect(component.destinos.length).toBe(0);
  });

  it('debe iniciar sin un destino favorito', () => {
    expect(component.destinoFavorito).toBe('');
  });

  it('debe iniciar sin destinos seleccionados', () => {
    expect(component.destinosSeleccionados.length).toBe(0);
  });

});