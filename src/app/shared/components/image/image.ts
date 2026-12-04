import { Component, input, linkedSignal } from '@angular/core';
import { Skeleton } from '../skeleton/skeleton';

/**
 * Immagine che arriva in ritardo (copertine, avatar remoti): al suo posto c'è `app-skeleton`
 * finché non è caricata, e sparisce anche se l'immagine non arriva (errore).
 * Le misure e il raggio vanno sul tag (`class`), così lo skeleton ha le stesse del contenuto vero;
 * le classi dell'`<img>` (es. lo zoom al passaggio) vanno in `imageClass`.
 *   <app-image [src]="comic.coverUrl" [alt]="title" class="aspect-3/4 w-full rounded-lg" />
 */
@Component({
  selector: 'app-image',
  imports: [Skeleton],
  templateUrl: './image.html',
  host: { class: 'relative block overflow-hidden bg-surface-800' },
})
export class Image {
  public readonly src = input.required<string>();
  public readonly alt = input<string>('');
  public readonly loading = input<'lazy' | 'eager'>('lazy');
  public readonly fetchPriority = input<'auto' | 'high' | 'low'>('auto');
  public readonly imageClass = input<string>('');

  /** Torna a false quando cambia `src` (es. si passa da un volume all'altro nella stessa pagina) */
  protected readonly loaded = linkedSignal<string, boolean>({
    source: this.src,
    computation: () => false,
  });
}
