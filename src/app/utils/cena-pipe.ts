import { Pipe, PipeTransform } from '@angular/core';
import { formatujCene } from './cena';

/** `{{ cena | cena }}` - jeden zapis waluty we wszystkich cennikach. */
@Pipe({ name: 'cena' })
export class CenaPipe implements PipeTransform {
  transform(cena: string | null | undefined): string {
    return cena ? formatujCene(cena) : '';
  }
}
