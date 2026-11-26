import { Component } from '@angular/core';
import { Wspolpraca } from './wspolpraca';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-wspolpraca-en',
  imports: [PageHero],
  templateUrl: './wspolpraca.en.html',
  styleUrl: './wspolpraca.scss',
})
export class WspolpracaEn extends Wspolpraca {
  protected override readonly oferta = [
    'Competitive pay for the trials you conduct',
    'Full administrative support and trial coordination',
    'Joint planning of the trial schedule',
    'A dedicated clinical trial coordinator',
    'Access to modern diagnostic equipment',
    'Support with patient recruitment',
    'Training in GCP and trial regulations',
    'Third-party liability insurance',
  ];

  protected override readonly sprzet = ['Endoscope', 'Ultrasound', 'ECG', 'Holter', 'Spirometer'];

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Work with us - For doctors and Sponsors/CROs | AmiCare Łódź',
      description:
        'Join AmiCare in Łódź, Poland as an Investigator. ICH GCP-compliant trials, competitive pay, modern equipment and consulting room rental.',
      path: '/en/work-with-us',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Work with us', sciezka: '/en/work-with-us' }]);
  }
}
