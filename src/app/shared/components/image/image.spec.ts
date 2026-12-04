import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Image } from './image';

@Component({
  imports: [Image],
  template: `<app-image
    [src]="src()"
    alt="Copertina"
    loading="eager"
    fetchPriority="high"
    imageClass="extra"
  />`,
})
class Host {
  public readonly src = signal<string>('/a.webp');
}

describe('Image', () => {
  let fixture: ComponentFixture<Host>;
  const html = () => fixture.nativeElement as HTMLElement;
  const img = () => html().querySelector('img') as HTMLImageElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('mostra lo skeleton finché l\'immagine non è caricata', () => {
    expect(html().querySelector('app-skeleton')).not.toBeNull();
  });

  it('toglie lo skeleton a immagine caricata', async () => {
    img().dispatchEvent(new Event('load'));
    await fixture.whenStable();
    expect(html().querySelector('app-skeleton')).toBeNull();
  });

  it('toglie lo skeleton anche se l\'immagine non arriva', async () => {
    img().dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(html().querySelector('app-skeleton')).toBeNull();
  });

  it('rimette lo skeleton quando cambia l\'immagine', async () => {
    img().dispatchEvent(new Event('load'));
    await fixture.whenStable();
    fixture.componentInstance.src.set('/b.webp');
    await fixture.whenStable();
    expect(html().querySelector('app-skeleton')).not.toBeNull();
  });

  it('passa alt, caricamento, priorità e classi all\'img', () => {
    expect(img().alt).toBe('Copertina');
    expect(img().getAttribute('loading')).toBe('eager');
    expect(img().getAttribute('fetchpriority')).toBe('high');
    expect(img().className).toContain('extra');
  });
});
