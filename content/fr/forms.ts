/**
 * forms.ts — Textes français des formulaires de diagnostic et de contact.
 * Libellés repris de la section 8.1 du PRD et de la page spécimen ; les
 * messages d'erreur et de confirmation sont rédigés pour le site et
 * attendent la validation du fondateur. Aucun ne promet de délai.
 */
import type { FormsContent } from '../types';

/** Dernière ligne des e-mails de confirmation. */
const signature = 'Insight Data & AI';

export const forms: FormsContent = {
  common: {
    optional: 'facultatif',
    choose: 'Sélectionnez',
    remaining: 'caractères restants',
    consent: 'J’accepte que mes données soient utilisées pour répondre à ma demande.',
    privacyLink: 'Lire la politique de confidentialité',
    sending: 'Envoi en cours…',
    failure: 'L’envoi n’a pas abouti. Votre saisie est conservée : vous pouvez réessayer, ou nous écrire directement.',
    noScript: 'Ce formulaire demande JavaScript. Activez-le dans votre navigateur, ou écrivez-nous directement.',
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Indiquez une adresse e-mail complète, par exemple nom@entreprise.ma.',
      phone: 'Indiquez le numéro au format international, par exemple +212 6 12 34 56 78.',
      tooLong: 'Ce texte dépasse la longueur autorisée.',
      choose: 'Choisissez une option de la liste.',
      chooseOne: 'Cochez au moins un domaine.',
      consent: 'Votre accord est nécessaire pour envoyer la demande.',
    },
  },
  assessment: {
    progress: 'Étapes de saisie',
    steps: ['Vous', 'Votre entreprise', 'Vos besoins'],
    fields: {
      name: { label: 'Nom complet' },
      email: { label: 'E-mail professionnel' },
      phone: { label: 'Téléphone', hint: 'Format international, par exemple +212 6 12 34 56 78.' },
      company: { label: 'Entreprise' },
      role: { label: 'Fonction' },
      sector: { label: 'Secteur d’activité' },
      sectorOther: { label: 'Précisez votre secteur' },
      size: { label: 'Taille de l’entreprise' },
      tools: { label: 'Outils utilisés' },
      domains: { label: 'Domaines d’intérêt' },
      challenges: { label: 'Principaux défis' },
    },
    otherSector: 'Autre',
    sizes: {
      '1-10': '1 à 10 personnes',
      '11-50': '11 à 50 personnes',
      '51-250': '51 à 250 personnes',
      '250+': 'Plus de 250 personnes',
    },
    tools: {
      erp: 'ERP',
      excel: 'Excel',
      databases: 'Bases de données',
      business: 'Logiciels métier',
      bi: 'Business Intelligence',
      other: 'Autre',
    },
    back: 'Retour',
    next: 'Continuer',
    submit: 'Envoyer la demande',
    confirmation: {
      title: 'Votre demande est bien reçue',
      text: 'Nous reprenons contact avec vous pour convenir de la suite.',
    },
    email: {
      subject: 'Votre demande de diagnostic est bien reçue',
      lines: [
        'Bonjour,',
        'Nous avons bien reçu votre demande de diagnostic gratuit. Nous reprenons contact avec vous pour convenir de la suite.',
        signature,
      ],
    },
  },
  contact: {
    fields: {
      name: { label: 'Nom' },
      email: { label: 'E-mail' },
      message: { label: 'Message' },
    },
    submit: 'Envoyer le message',
    confirmation: 'Votre message est bien reçu.',
    email: {
      subject: 'Votre message est bien reçu',
      lines: ['Bonjour,', 'Nous avons bien reçu votre message.', signature],
    },
  },
};
