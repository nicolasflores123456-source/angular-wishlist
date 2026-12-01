import {
  destinosViajesReducer
} from './destinos-viajes.reducer';

import {
  initialDestinosViajesState
} from './destinos-viajes-state.model';

import {
  inicializarDestinos,
  agregarDestino,
  elegirFavorito,
  eliminarDestino,
  voteUp,
  voteDown,
  resetVotes
} from './destinos-viajes.actions';

import { DestinoViaje } from './destino-viaje.models';

describe('DestinosViajesReducer', () => {

  const crearDestino = () =>
    new DestinoViaje('Madrid', 'https://example.com/madrid.jpg');

  it('debe devolver el estado inicial', () => {

    const estado = destinosViajesReducer(undefined, {
      type: 'ACCION_DESCONOCIDA'
    });

    expect(estado).toEqual(initialDestinosViajesState);

  });

  it('debe inicializar los destinos', () => {

    const destinos = [crearDestino()];

    const estado = destinosViajesReducer(
      initialDestinosViajesState,
      inicializarDestinos({ destinos })
    );

    expect(estado.items).toEqual(destinos);
    expect(estado.loading).toBe(false);

  });

  it('debe agregar un destino', () => {

    const destino = crearDestino();

    const estado = destinosViajesReducer(
      initialDestinosViajesState,
      agregarDestino({ destino })
    );

    expect(estado.items).toContain(destino);

  });

  it('debe elegir un destino favorito', () => {

    const destino = crearDestino();

    const estado = destinosViajesReducer(
      initialDestinosViajesState,
      elegirFavorito({ destino })
    );

    expect(estado.favorito).toEqual(destino);

  });

  it('debe eliminar un destino', () => {

    const destino = crearDestino();

    const estadoInicial = {
      ...initialDestinosViajesState,
      items: [destino]
    };

    const estado = destinosViajesReducer(
      estadoInicial,
      eliminarDestino({ nombre: 'Madrid' })
    );

    expect(estado.items.length).toBe(0);

  });

  it('debe aumentar los votos', () => {

    const destino = crearDestino();

    const estadoInicial = {
      ...initialDestinosViajesState,
      items: [destino]
    };

    const estado = destinosViajesReducer(
      estadoInicial,
      voteUp({ nombre: 'Madrid' })
    );

    expect(estado.items[0].votes).toBe(1);

  });

  it('debe disminuir los votos', () => {

    const destino = crearDestino();

    const estadoInicial = {
      ...initialDestinosViajesState,
      items: [destino]
    };

    const estado = destinosViajesReducer(
      estadoInicial,
      voteDown({ nombre: 'Madrid' })
    );

    expect(estado.items[0].votes).toBe(-1);

  });

  it('debe reiniciar los votos', () => {

    const destino = crearDestino();
    destino.votes = 5;

    const estadoInicial = {
      ...initialDestinosViajesState,
      items: [destino]
    };

    const estado = destinosViajesReducer(
      estadoInicial,
      resetVotes()
    );

    expect(estado.items[0].votes).toBe(0);

  });

  it('no debe modificar el estado original', () => {

    const destino = crearDestino();

    const estadoInicial = {
      ...initialDestinosViajesState,
      items: [destino]
    };

    const estado = destinosViajesReducer(
      estadoInicial,
      voteUp({ nombre: 'Madrid' })
    );

    expect(estado).not.toBe(estadoInicial);
    expect(estado.items).not.toBe(estadoInicial.items);
    expect(estadoInicial.items[0].votes).toBe(0);

  });

});