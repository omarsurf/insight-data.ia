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
    remaining: 'caractères restants',
    consent: 'J’accepte que mes données soient utilisées pour répondre à ma demande.',
    sending: 'Envoi en cours…',
    failure: 'L’envoi n’a pas abouti. Votre saisie est conservée : vous pouvez réessayer, ou nous écrire directement.',
    noScript: 'Ce formulaire demande JavaScript. Activez-le dans votre navigateur, ou écrivez-nous directement.',
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Indiquez une adresse e-mail complète, par exemple nom@entreprise.ma.',
      phone: 'Indiquez le numéro au format international, par exemple +212 6 12 34 56 78.',
      tooLong: 'Ce texte dépasse la longueur autorisée.',
      choose: 'Sélectionnez une réponse parmi les choix proposés.',
      consent: 'Votre accord est nécessaire pour envoyer la demande.',
    },
  },
  assessment: {
    progress: 'Progression du diagnostic',
    stages: ['Votre situation', 'Vos priorités', 'Votre demande'],
    fields: {
      name: { label: 'Nom complet' },
      email: { label: 'E-mail professionnel' },
      phone: { label: 'Téléphone', hint: 'Format international, par exemple +212 6 12 34 56 78.' },
      company: { label: 'Entreprise' },
      message: { label: 'Votre demande', hint: 'Vous pouvez modifier ce texte. Les réponses du questionnaire seront jointes à votre demande.' },
    },
    questions: {
      sector: {
        title: 'Dans quel secteur évolue votre entreprise ?',
        summary: 'Notre secteur',
        options: {
          agrifood: 'Agroalimentaire',
          factory: 'Usine / production industrielle',
          iqf: 'IQF (surgélation)',
          trade: 'Import / export',
          services: 'Commerce et services',
        },
      },
      tools: {
        title: 'Où se trouvent les données qui font tourner votre activité ?',
        summary: 'Nos outils et sources de données',
        options: {
          sheets: 'Excel ou Google Sheets',
          crm: 'Outil de suivi client (CRM)',
          erp: 'Progiciel de gestion (ERP)',
          databases: 'Bases de données',
          business: 'Logiciels métier',
          unsure: 'Nous ne savons pas encore',
        },
      },
      collection: {
        title: 'Comment rassemblez-vous vos données aujourd’hui pour avoir une vue d’ensemble ?',
        summary: 'Notre façon de regrouper les données',
        options: {
          separate: 'Nous consultons chaque outil séparément',
          manual: 'Nous réunissons les données à la main',
          connected: 'Certaines sources sont déjà connectées',
          centralized: 'Nos données sont centralisées et se mettent à jour automatiquement',
          unsure: 'Nous ne savons pas encore',
        },
      },
      analysis: {
        title: 'Aujourd’hui, que vous permettent de comprendre vos chiffres ?',
        summary: 'Ce que nos analyses nous aident à comprendre',
        options: {
          status: 'L’état actuel de l’activité',
          variance: 'Les écarts par rapport aux objectifs',
          explanation: 'Les causes de ces écarts',
          forecast: 'Ce qui pourrait se passer dans les prochains mois',
          rarely: 'Nous analysons encore peu nos chiffres',
        },
      },
      decisions: {
        title: 'Quelles décisions vos chiffres vous aident-ils déjà à prendre ?',
        summary: 'Nos usages des données pour décider',
        options: {
          offers: 'Ajuster les prix ou les offres',
          stock: 'Prévoir les stocks ou la production',
          teams: 'Organiser les équipes',
          customers: 'Choisir les clients à relancer',
          suppliers: 'Choisir ou négocier avec les fournisseurs',
          logistics: 'Organiser les expéditions ou la logistique',
          rarely: 'Nous les utilisons encore peu pour décider',
        },
      },
      automation: {
        title: 'Si vos données se mettaient à jour toutes seules, qu’est-ce qui vous aiderait ?',
        summary: 'Ce que nous attendrions d’une mise à jour automatique',
        options: {
          time: 'Passer moins de temps à copier des fichiers',
          errors: 'Éviter les erreurs de saisie',
          freshness: 'Avoir des chiffres à jour plus tôt',
          combine: 'Voir ensemble des données aujourd’hui dispersées',
          littleImpact: 'Cela changerait peu de choses pour nous',
        },
      },
      interests: {
        title: 'Sur quels sujets aimeriez-vous avancer ?',
        summary: 'Les sujets qui nous intéressent',
        options: {
          foundation: 'Regrouper et fiabiliser nos données',
          analytics: 'Mieux comprendre nos résultats',
          forecast: 'Anticiper avec notre historique',
          language: 'Gagner du temps sur nos documents et messages avec l’IA',
          agents: 'Déléguer des tâches à des agents IA',
          vision: 'Accélérer nos contrôles visuels avec l’IA',
        },
      },
      foundation: {
        title: 'Qu’est-ce qui vous aiderait à disposer de données fiables et faciles à retrouver ?',
        summary: 'Notre priorité pour regrouper les données',
        options: {
          scattered: 'Réunir des données dispersées',
          updates: 'Actualiser les données automatiquement',
          consistency: 'Corriger les écarts entre outils',
          access: 'Accéder plus facilement aux données utiles',
        },
      },
      analytics: {
        title: 'Quels résultats aimeriez-vous enfin pouvoir expliquer ?',
        summary: 'Le résultat que nous aimerions expliquer',
        options: { sales: 'Une baisse des ventes', margin: 'Des écarts de marge', delays: 'Des retards récurrents', retention: 'Des clients qui ne reviennent plus' },
      },
      forecast: {
        title: 'Qu’aimeriez-vous voir venir assez tôt pour pouvoir agir ?',
        summary: 'Ce que nous aimerions anticiper',
        options: { demand: 'Un pic ou un creux de demande', shortage: 'Une rupture de stock', breakdowns: 'Une panne ou un retard', churn: 'Le départ d’un client' },
      },
      language: {
        title: 'Sur quels travaux avec vos documents ou vos messages aimeriez-vous récupérer du temps ?',
        summary: 'Le travail que nous aimerions accélérer avec l’IA',
        options: { find: 'Retrouver une information', summarize: 'Résumer un dossier', extract: 'Extraire des données de factures', draft: 'Préparer une réponse' },
      },
      agents: {
        title: 'Quelles tâches aimeriez-vous déléguer tout en gardant la validation finale ?',
        summary: 'La tâche que nous aimerions déléguer',
        options: {
          route: 'Trier et orienter les demandes entrantes',
          update: 'Mettre à jour le dossier d’un client',
          report: 'Préparer et transmettre un rapport',
          followUp: 'Suivre les dossiers en attente',
        },
      },
      vision: {
        title: 'Quels contrôles visuels gagneraient à être faits plus vite ou plus régulièrement ?',
        summary: 'Le contrôle visuel à améliorer',
        options: {
          defects: 'Repérer des défauts sur les produits',
          count: 'Compter des articles',
          packaging: 'Vérifier la conformité d’un emballage',
          equipment: 'Contrôler l’état d’un équipement',
        },
      },
      outcome: {
        title: 'À quoi verriez-vous que le projet vous aide vraiment ?',
        summary: 'Le résultat qui compterait le plus pour nous',
        options: {
          time: 'Moins de temps passé sur nos rapports',
          errors: 'Moins d’erreurs à corriger',
          decisions: 'Des décisions prises plus tôt',
          anticipation: 'Moins d’imprévus dans notre activité',
        },
      },
    },
    other: { option: 'Autre', label: 'Précisez votre réponse' },
    priorities: {
      title: 'Par quoi aimeriez-vous commencer ?',
      hint: 'Choisissez jusqu’à trois sujets à préciser.',
      skip: 'Passer à ma demande',
    },
    identity: 'À qui pouvons-nous répondre ?',
    review: 'Relisez votre demande',
    opening: 'Bonjour, je souhaite un diagnostic gratuit pour identifier comment mieux exploiter les données de notre entreprise. Voici notre situation et les sujets que nous aimerions aborder.',
    answersLabel: 'Réponses au questionnaire',
    chooseSeveral: 'Vous pouvez sélectionner plusieurs réponses.',
    back: 'Précédent',
    next: 'Suivant',
    skip: 'Passer cette question',
    submit: 'Envoyer ma demande de diagnostic',
    regenerate: 'Actualiser le texte à partir de mes réponses',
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
