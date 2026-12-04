import { Component } from '@angular/core';
import { CardFrame } from '../card-frame/card-frame';
import { Skeleton } from '../skeleton/skeleton';
import { SkeletonText } from '../skeleton-text/skeleton-text';

/** Al posto di `app-comic-card` mentre i volumi arrivano: stessa cornice e stesse misure, così nulla si sposta. */
@Component({
  selector: 'app-comic-card-skeleton',
  imports: [CardFrame, Skeleton, SkeletonText],
  templateUrl: './comic-card-skeleton.html',
  host: { class: 'block h-full', 'aria-hidden': 'true' },
})
export class ComicCardSkeleton {}
