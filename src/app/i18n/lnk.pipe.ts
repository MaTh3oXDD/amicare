import { inject, Pipe, PipeTransform } from '@angular/core';
import { Jezyki, lokalizuj } from './lang';

/**
 * Polski adres -> adres w bieżącym języku: `[routerLink]="'/cennik' | lnk"`.
 * Dzięki temu dane (linki w plikach .ts) i komponenty współdzielone trzymają
 * jeden, polski zestaw ścieżek.
 */
@Pipe({ name: 'lnk', pure: false })
export class LnkPipe implements PipeTransform {
  private readonly jezyki = inject(Jezyki);

  transform(adres: string | null | undefined): string {
    return adres ? lokalizuj(adres, this.jezyki.jezyk()) : '';
  }
}
