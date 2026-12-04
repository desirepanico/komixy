import { Component, computed, input } from '@angular/core';
import { Skeleton } from '../skeleton/skeleton';

/**
 * Righe di testo che stanno per arrivare. Ogni riga è alta quanto il testo vero (`h-lh`):
 * dai a `class` la stessa dimensione e interlinea del testo (es. `text-sm/5`).
 * Con più righe l'ultima è più corta. La larghezza si dà con `class` (es. `w-2/3`).
 *   <app-skeleton-text class="text-xs/4" [lines]="3" />
 */
@Component({
  selector: 'app-skeleton-text',
  imports: [Skeleton],
  templateUrl: './skeleton-text.html',
  host: { class: 'flex flex-col gap-1' },
})
export class SkeletonText {
  public readonly lines = input<number>(1);

  protected readonly rows = computed(() =>
    Array.from({ length: Math.max(1, this.lines()) }, (_, i) => i),
  );
}
