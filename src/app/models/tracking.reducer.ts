import { createReducer, on } from '@ngrx/store';

import { registrarClick } from './tracking.actions';

export interface TrackingState {
  contadores: Record<string, number>;
}

export const initialTrackingState: TrackingState = {
  contadores: {}
};

export const trackingReducer = createReducer(

  initialTrackingState,

  on(
    registrarClick,
    (state, { tag }): TrackingState => ({

      ...state,

      contadores: {
        ...state.contadores,
        [tag]: (state.contadores[tag] ?? 0) + 1
      }

    })
  )

);