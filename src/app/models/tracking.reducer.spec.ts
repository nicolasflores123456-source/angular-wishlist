import {
  trackingReducer,
  initialTrackingState
} from './tracking.reducer';

import {
  registrarClick
} from './tracking.actions';

describe('TrackingReducer', () => {

  it('debe devolver el estado inicial', () => {

    const estado = trackingReducer(undefined, {
      type: 'ACCION_DESCONOCIDA'
    });

    expect(estado).toEqual(initialTrackingState);

  });

  it('debe registrar el primer clic', () => {

    const estado = trackingReducer(
      initialTrackingState,
      registrarClick({ tag: 'favorito' })
    );

    expect(estado.contadores['favorito']).toBe(1);

  });

  it('debe acumular varios clics', () => {

    const primerEstado = trackingReducer(
      initialTrackingState,
      registrarClick({ tag: 'favorito' })
    );

    const segundoEstado = trackingReducer(
      primerEstado,
      registrarClick({ tag: 'favorito' })
    );

    expect(segundoEstado.contadores['favorito']).toBe(2);

  });

  it('debe mantener contadores independientes', () => {

    const primerEstado = trackingReducer(
      initialTrackingState,
      registrarClick({ tag: 'favorito' })
    );

    const segundoEstado = trackingReducer(
      primerEstado,
      registrarClick({ tag: 'votacion' })
    );

    expect(segundoEstado.contadores['favorito']).toBe(1);
    expect(segundoEstado.contadores['votacion']).toBe(1);

  });

  it('no debe modificar el estado original', () => {

    const estadoInicial = {
      contadores: {
        favorito: 2
      }
    };

    const estado = trackingReducer(
      estadoInicial,
      registrarClick({ tag: 'favorito' })
    );

    expect(estado).not.toBe(estadoInicial);
    expect(estado.contadores).not.toBe(estadoInicial.contadores);
    expect(estadoInicial.contadores.favorito).toBe(2);
    expect(estado.contadores['favorito']).toBe(3);

  });

});