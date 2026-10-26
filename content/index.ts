/**
 * index.ts — Point d'accès au contenu des pages, par langue.
 * Les deux langues partagent les mêmes types : une traduction incomplète
 * fait échouer la compilation.
 */
import type { Locale } from '@/i18n/routing';
import { about as aboutFr } from './fr/about';
import { about as aboutEn } from './en/about';
import { assessment as assessmentFr } from './fr/assessment';
import { assessment as assessmentEn } from './en/assessment';
import { collaboration as collaborationFr } from './fr/collaboration';
import { collaboration as collaborationEn } from './en/collaboration';
import { ctaBanner as ctaBannerEn } from './en/common';
import { ctaBanner as ctaBannerFr } from './fr/common';
import { contact as contactFr } from './fr/contact';
import { contact as contactEn } from './en/contact';
import { forms as formsFr } from './fr/forms';
import { forms as formsEn } from './en/forms';
import { home as homeFr } from './fr/home';
import { home as homeEn } from './en/home';
import { industries as industriesFr } from './fr/industries';
import { industries as industriesEn } from './en/industries';
import { methodology as methodologyFr } from './fr/methodology';
import { methodology as methodologyEn } from './en/methodology';
import { scenes as scenesFr } from './fr/scenes';
import { scenes as scenesEn } from './en/scenes';
import { solutions as solutionsFr } from './fr/solutions';
import { solutions as solutionsEn } from './en/solutions';
import type {
  AboutContent,
  AssessmentContent,
  CollaborationContent,
  ContactContent,
  CtaContent,
  FormsContent,
  HomeContent,
  IndustriesContent,
  MethodologyContent,
  ScenesContent,
  SolutionsContent,
} from './types';

const homeByLocale: Record<Locale, HomeContent> = { fr: homeFr, en: homeEn };

/** Contenu de l'accueil dans la langue demandée. */
export function getHomeContent(locale: Locale): HomeContent {
  return homeByLocale[locale];
}

const solutionsByLocale: Record<Locale, SolutionsContent> = { fr: solutionsFr, en: solutionsEn };
const ctaByLocale: Record<Locale, CtaContent> = { fr: ctaBannerFr, en: ctaBannerEn };

/** Contenu de la page Solutions et des six domaines. */
export function getSolutionsContent(locale: Locale): SolutionsContent {
  return solutionsByLocale[locale];
}

const scenesByLocale: Record<Locale, ScenesContent> = { fr: scenesFr, en: scenesEn };

/** Textes des six écrans animés des pages de domaine. */
export function getScenesContent(locale: Locale): ScenesContent {
  return scenesByLocale[locale];
}

/** Contenu du bandeau d'appel au diagnostic. */
export function getCtaContent(locale: Locale): CtaContent {
  return ctaByLocale[locale];
}

const methodologyByLocale: Record<Locale, MethodologyContent> = { fr: methodologyFr, en: methodologyEn };

/** Contenu de la page Méthodologie. */
export function getMethodologyContent(locale: Locale): MethodologyContent {
  return methodologyByLocale[locale];
}

const industriesByLocale: Record<Locale, IndustriesContent> = { fr: industriesFr, en: industriesEn };
const collaborationByLocale: Record<Locale, CollaborationContent> = { fr: collaborationFr, en: collaborationEn };
const aboutByLocale: Record<Locale, AboutContent> = { fr: aboutFr, en: aboutEn };

/** Contenu de la page Secteurs. */
export function getIndustriesContent(locale: Locale): IndustriesContent {
  return industriesByLocale[locale];
}

/** Contenu de la page Collaboration. */
export function getCollaborationContent(locale: Locale): CollaborationContent {
  return collaborationByLocale[locale];
}

/** Contenu de la page À propos. */
export function getAboutContent(locale: Locale): AboutContent {
  return aboutByLocale[locale];
}

const assessmentByLocale: Record<Locale, AssessmentContent> = { fr: assessmentFr, en: assessmentEn };
const contactByLocale: Record<Locale, ContactContent> = { fr: contactFr, en: contactEn };

/** Contenu de la page Diagnostic gratuit. */
export function getAssessmentContent(locale: Locale): AssessmentContent {
  return assessmentByLocale[locale];
}

/** Contenu de la page Contact. */
export function getContactContent(locale: Locale): ContactContent {
  return contactByLocale[locale];
}

const formsByLocale: Record<Locale, FormsContent> = { fr: formsFr, en: formsEn };

/** Textes des formulaires. */
export function getFormsContent(locale: Locale): FormsContent {
  return formsByLocale[locale];
}
