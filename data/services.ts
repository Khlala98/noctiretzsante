import { Activity, HandHeart, Heart } from 'lucide-react';
import type { ServiceCategory } from '@/types';
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'soins-techniques',
    icon: Activity,
    title: 'Soins techniques',
    description:
      'Actes infirmiers spécialisés nécessitant une expertise technique, réalisés dans le confort de votre domicile.',
    theme: 'teal',
    services: [
      {
        icon: Activity,
        title: 'Perfusions',
        description:
          'Perfusions : antibiothérapie, hydratation, chimiothérapie à domicile',
      },
      {
        icon: Activity,
        title: 'Nutrition',
        description: 'Nutrition entérale et parentérale',
      },
      {
        icon: Activity,
        title: 'Suivi du diabète',
        description:
          "Suivi du diabète : glycémie capillaire, injection d'insuline",
      },
      {
        icon: Activity,
        title: 'Dialyse péritonéale',
        description: 'Dialyse péritonéale',
      },
      {
        icon: Activity,
        title: 'Administration des traitements',
        description:
          'Administration des traitements : injections, pansements complexes',
      },
      {
        icon: Activity,
        title: 'Surveillance post-opératoire',
        description: 'Surveillance post-opératoire',
      },
    ],
  },
  {
    id: 'soins-accompagnement',
    icon: HandHeart,
    title: "Soins d'accompagnement",
    description:
      'Un accompagnement humain et bienveillant pour le confort et la sécurité de vos nuits.',
    theme: 'gold',
    services: [
      {
        icon: Heart,
        title: 'Aide au coucher',
        description: 'Aide au coucher et installation pour la nuit',
      },
      {
        icon: Heart,
        title: 'Nursing',
        description: "Nursing : toilette, soins d'hygiène, changes",
      },
      {
        icon: Heart,
        title: "Prévention d'escarres",
        description:
          "Prévention d'escarres : positionnement, surveillance cutanée",
      },
      {
        icon: Heart,
        title: 'Soins de confort',
        description: 'Soins de confort et bien-être',
      },
      {
        icon: Heart,
        title: 'Accompagnement psychiatrique',
        description: 'Accompagnement des patients psychiatriques',
      },
      {
        icon: Heart,
        title: 'Surveillance nocturne',
        description: 'Surveillance et réassurance nocturne',
      },
    ],
  },
  {
    id: 'soins-palliatifs',
    icon: Heart,
    title: 'Soins palliatifs',
    description:
      "Accompagnement de fin de vie avec dignité, dans le respect des volontés du patient et de sa famille.",
    theme: 'primary',
    services: [
      {
        icon: Heart,
        title: 'Gestion de la douleur',
        description:
          "Gestion de la douleur : administration d'antalgiques, PCA",
      },
      {
        icon: Heart,
        title: 'Soins de confort',
        description: 'Soins de confort de fin de vie',
      },
      {
        icon: Heart,
        title: 'Accompagnement',
        description: 'Accompagnement du patient et de la famille',
      },
      {
        icon: Heart,
        title: 'Collaboration HAD',
        description:
          "Collaboration avec les équipes d'HAD et les médecins",
      },
      {
        icon: Heart,
        title: 'Présence humaine',
        description:
          'Présence humaine et écoute dans les moments difficiles',
      },
      {
        icon: Heart,
        title: 'Dignité du patient',
        description:
          'Respect de la dignité et des volontés du patient',
      },
    ],
  },
];
