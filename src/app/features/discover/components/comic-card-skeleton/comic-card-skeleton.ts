import { Component } from '@angular/core';
import { CardFrame } from '@shared/components/card-frame/card-frame';
import { Skeleton } from '@shared/components/skeleton/skeleton';

/** Al posto di `app-comic-card` mentre i volumi arrivano: stessa cornice e stesse misure. */
@Component({
  selector: 'app-comic-card-skeleton',
  imports: [CardFrame, Skeleton],
  templateUrl: './comic-card-skeleton.html',
  host: { class: 'block h-full', 'aria-hidden': 'true' },
})
export class ComicCardSkeleton {}
