import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ComicCardSkeleton } from './comic-card-skeleton';

describe('ComicCardSkeleton', () => {
  let fixture: ComponentFixture<ComicCardSkeleton>;
  const host = () => fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ComicCardSkeleton] }).compileComponents();
    fixture = TestBed.createComponent(ComicCardSkeleton);
    await fixture.whenStable();
  });

  it('ha la cornice, la copertina 3:4 e tre righe di testo', () => {
    expect(host().querySelector('app-card-frame')).not.toBeNull();
    expect(host().querySelector('app-skeleton.aspect-3\\/4')).not.toBeNull();
    expect(host().querySelectorAll('app-skeleton-text').length).toBe(3);
  });

  it('è nascosto ai lettori di schermo', () => {
    expect(host().getAttribute('aria-hidden')).toBe('true');
  });
});
