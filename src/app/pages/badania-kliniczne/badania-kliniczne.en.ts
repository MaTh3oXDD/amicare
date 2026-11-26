import { Component } from '@angular/core';
import { BadaniaKliniczne, Phase } from './badania-kliniczne';
import { PageHero } from '../../components/page-hero/page-hero';
import { StudyCard } from './components/study-card/study-card';
import { Study } from './models/study';
import { BADANIA_EN } from '../../i18n/badania-kliniczne.en';

const PHASES_EN: Phase[] = [
  {
    numeral: 'I',
    title: 'Safety',
    desc: 'The first step is an initial assessment of the safety of the substance being studied. Trials involve a few dozen healthy volunteers, in whom metabolism, absorption, elimination, possible toxicity and interactions of the substance are assessed. This phase makes it possible to set the dose. Trials are run at specialised centres, usually belonging to pharmaceutical companies or research institutions. In cancer therapies, Phase I is combined with Phase II so that healthy volunteers are not exposed to highly toxic substances.',
  },
  {
    numeral: 'II',
    title: 'Efficacy',
    desc: 'At this stage researchers determine whether the medicine works in a specific group of patients and whether it is safe for them. They also assess the relationship between dose and therapeutic effect, which sets the dose for the next phases. Efficacy and safety are monitored throughout Phase II. Data on absorption, metabolism and excretion of the medicine by sex and age are analysed in detail. The new medicine is compared with placebo or standard treatment in a blinded trial - neither the patient nor the investigator knows whether the patient is receiving the substance being studied or placebo. Participants are randomly selected volunteers, usually several hundred people with the disease. The phase succeeds when the benefits clearly outweigh the risks, which allows the trial to move to the next stage.',
  },
  {
    numeral: 'III',
    title: 'Comparison',
    desc: 'Phase III aims to finally confirm that the substance is effective in treating the disease. It studies the relationship between the safety and efficacy of the medicine in both short- and long-term use. Groups of up to several thousand patients take part, and the trial lasts from one to several years. As in Phase II, a double-blind method and random patient selection are used. After Phase III is completed successfully, the medicine can be registered and authorised for marketing. The documentation sent to the regulator includes all data collected during the preclinical and clinical studies (Phases I-III) and can run to thousands of pages. Before starting a research programme, manufacturers consult the regulators to define the patient population precisely and minimise the risk of the documentation being rejected for lack of key information.',
  },
  {
    numeral: 'IV',
    title: 'Observation',
    desc: 'The last phase of clinical trials concerns medicines that are already registered and on the market, i.e. available for sale. This stage aims to determine whether the medicine is safe in all the indications recommended by the manufacturer and for all patient groups. In this phase the results of the earlier stages are verified, and new uses are sought for medicines already on the market.',
  },
];

@Component({
  selector: 'app-badania-kliniczne-en',
  imports: [PageHero, StudyCard],
  templateUrl: './badania-kliniczne.en.html',
  styleUrl: './badania-kliniczne.scss',
})
export class BadaniaKliniczneEn extends BadaniaKliniczne {
  protected override readonly phases = PHASES_EN;

  /** Etykiety przycisków filtra; wartości (polskie miasta) zostają do filtrowania. */
  protected readonly etykietaMiasta: Record<string, string> = {
    Wszystkie: 'All',
    Łódź: 'Łódź',
    'Jelenia Góra': 'Jelenia Góra',
  };

  protected override dane(): Study[] {
    return BADANIA_EN;
  }

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Clinical trials - AmiCare | Łódź and Jelenia Góra',
      description:
        'Current clinical trials and pre-screening questionnaires at AmiCare in Łódź and Jelenia Góra, Poland. See the list of conditions and apply.',
      path: '/en/clinical-trials',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Clinical trials', sciezka: '/en/clinical-trials' }]);
    this.seo.setJsonLd('ld-badania-kliniczne', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Clinical trials currently running at AmiCare',
      itemListElement: BADANIA_EN.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'MedicalTrial',
          name: `${b.jednostka} - clinical trial, ${b.miasto}`,
          ...(b.slug ? { url: `https://amicare.pl/en/clinical-trials/${b.slug}` } : {}),
          ...(b.lead ? { description: b.lead } : {}),
          healthCondition: { '@type': 'MedicalCondition', name: b.jednostka },
          studyLocation: { '@type': 'City', name: b.miasto },
          sponsor: {
            '@type': 'MedicalOrganization',
            name: 'AmiCare Medical Centre',
            url: 'https://amicare.pl/en',
          },
        },
      })),
    });
  }
}
