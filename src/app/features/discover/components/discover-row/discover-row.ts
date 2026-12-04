import { Component, inject, input, ViewEncapsulation } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ComicsNavigationService } from '@features/comics/services/comics-navigation/comics-navigation.service';
import { BookmarkButton } from '@shared/components/bookmark-button/bookmark-button';
import { ComicCard } from '@shared/components/comic-card/comic-card';
import { HorizontalScroller } from '@shared/components/horizontal-scroller/horizontal-scroller';
import { Tag } from '@shared/components/tag/tag';
import { CatalogItem } from '@shared/models/catalog-item.model';
import { ComicCardSkeleton } from '../comic-card-skeleton/comic-card-skeleton';

/** Una riga di Scopri: titolo, sottotitolo e i volumi, che scorrono di lato o stanno in griglia (`grid`, per i risultati). */
@Component({
  selector: 'app-discover-row',
  imports: [BookmarkButton, ComicCard, ComicCardSkeleton, HorizontalScroller, Tag, TranslocoPipe],
  templateUrl: './discover-row.html',
  styleUrl: './discover-row.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'block min-w-0' },
})
export class DiscoverRow {
  protected readonly comicsNavigation = inject(ComicsNavigationService);

  protected readonly placeholders = [1, 2, 3, 4, 5, 6];

  /** Titolo e sottotitolo già tradotti */
  public readonly title = input.required<string>();
  public readonly subtitle = input<string>('');
  /** Quanti titoli ha la riga: se manca, non si mostra */
  public readonly count = input<number | null>(null);
  public readonly items = input.required<readonly CatalogItem[]>();
  public readonly grid = input<boolean>(false);
  /** Finché i volumi non sono arrivati si vedono le card scheletro al posto delle card */
  public readonly loading = input<boolean>(false);
}
