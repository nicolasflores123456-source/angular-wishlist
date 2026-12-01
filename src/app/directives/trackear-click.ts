import {
  Directive,
  ElementRef,
  inject,
  OnInit,
  OnDestroy
} from '@angular/core';

import { Store } from '@ngrx/store';
import { fromEvent, Subscription } from 'rxjs';

import { registrarClick } from '../models/tracking.actions';

@Directive({
  selector: '[appTrackearClick]',
  standalone: true
})
export class TrackearClick implements OnInit, OnDestroy {

  private readonly elemento = inject(ElementRef<HTMLElement>);
  private readonly store = inject(Store);

  private suscripcion?: Subscription;

  ngOnInit(): void {

    this.suscripcion = fromEvent<MouseEvent>(
      this.elemento.nativeElement,
      'click'
    ).subscribe(() => {

      const etiquetas: string | null =
        this.elemento.nativeElement.getAttribute(
          'data-trackear-tags'
        );

      if (!etiquetas) {
        return;
      }

      const tags: string[] = etiquetas
        .trim()
        .split(/\s+/)
        .filter((tag: string) => tag.length > 0);

      tags.forEach((tag: string) => {

        this.store.dispatch(
          registrarClick({ tag })
        );

      });

    });

  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }

}