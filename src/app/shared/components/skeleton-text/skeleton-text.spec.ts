import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { SkeletonText } from './skeleton-text';

@Component({ imports: [SkeletonText], template: `<app-skeleton-text [lines]="lines()" />` })
class Host {
  public readonly lines = signal<number>(1);
}

describe('SkeletonText', () => {
  let fixture: ComponentFixture<Host>;
  const rows = () =>
    Array.from(fixture.nativeElement.querySelectorAll('app-skeleton')) as HTMLElement[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
  });

  it('di default ha una riga a tutta larghezza', () => {
    expect(rows().length).toBe(1);
    expect(rows()[0].classList).toContain('w-full');
  });

  it("ha tante righe quante richieste, con l'ultima più corta", async () => {
    fixture.componentInstance.lines.set(3);
    await fixture.whenStable();
    expect(rows().length).toBe(3);
    expect(rows()[1].classList).toContain('w-full');
    expect(rows()[2].classList).toContain('w-3/4');
  });

  it('con un valore minore di 1 mostra comunque una riga', async () => {
    fixture.componentInstance.lines.set(0);
    await fixture.whenStable();
    expect(rows().length).toBe(1);
  });
});
