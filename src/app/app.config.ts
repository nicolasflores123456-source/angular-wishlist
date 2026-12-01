import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { destinosViajesReducer } from './models/destinos-viajes.reducer';
import { DestinosViajesEffects } from './models/destinos-viajes.effects';

import {
  APP_CONFIG,
  APP_CONFIG_VALUE
} from './app-config';

import { AppLoadService } from './app-load.service';

// Configuración de traducciones
import {
  provideTranslateService,
  TranslateLoader
} from '@ngx-translate/core';

import { CustomTranslationLoader } from './translation-loader';

import { provideMapboxGL } from 'ngx-mapbox-gl';
import { MAPBOX_ACCESS_TOKEN } from './config/mapbox-token';

import { trackingReducer } from './models/tracking.reducer';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(routes),

    provideHttpClient(),

    provideMapboxGL({
      accessToken: MAPBOX_ACCESS_TOKEN
    }),

    {
      provide: APP_CONFIG,
      useValue: APP_CONFIG_VALUE
    },

    // Configuración de NgRx
    provideStore({
      destinos: destinosViajesReducer,
      tracking: trackingReducer
    }),

    provideEffects(DestinosViajesEffects),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false
    }),

    // Inicialización de destinos
    provideAppInitializer(() => {
      return inject(AppLoadService).initializeDestinos();
    }),

    // Configuración de ngx-translate
    provideTranslateService({
      fallbackLang: 'es',
      lang: 'es',
      loader: {
        provide: TranslateLoader,
        useClass: CustomTranslationLoader
      }
    })

  ]
};