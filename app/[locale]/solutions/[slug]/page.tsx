/**
 * page.tsx — Page d'un domaine de solutions (gabarit commun aux six).
 * Fil d'Ariane, titre, accroche, présentation, capacités, exemple, objectif
 * et navigation entre domaines (PRD, section 6.3). Le slug de l'URL est
 * propre à chaque langue ; l'identifiant du domaine relie les deux.
 */
import { Suspense, ViewTransition } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ConditionNote, ExampleBlock, Goal } from '@/components/blocks';
import { Glyph } from '@/components/glyph';
import { JsonLd } from '@/components/json-ld';
import { CtaBanner } from '@/components/cta-banner';
import { PageBody } from '@/components/page-header';
import { PageShell } from '@/components/page-shell';
import { TraceBreadcrumb } from '@/components/solutions/breadcrumb';
import { CapabilityList } from '@/components/solutions/capability-list';
import { SolutionIntro } from '@/components/solutions/solution-intro';
import { SolutionNav } from '@/components/solutions/solution-nav';
import { SolutionScene } from '@/components/solutions/solution-scene';
import { getCtaContent, getSolutionsContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import { buildMetadata, pathFor, siteName, siteUrl } from '@/lib/metadata';
import { findSolutionBySlug, solutions } from '@/lib/solutions';

type Props = PageProps<'/[locale]/solutions/[slug]'>;

/** Les six slugs de la langue en cours. */
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return solutions.map((solution) => ({ slug: solution.slug[params.locale as Locale] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const solution = findSolutionBySlug(slug, locale as Locale);
  if (!solution) return {};

  const t = await getTranslations('solutions');
  // La description d'un domaine est sa question d'accroche : courte et propre à la page.
  const item = getSolutionsContent(locale as Locale).items.find((entry) => entry.id === solution.id);
  return buildMetadata({ solutionId: solution.id }, locale as Locale, t(solution.id), item?.hook ?? '');
}

// Le gabarit prérend un contour statique immédiatement ; le contenu propre au
// domaine (dépendant de params) se résout dans la limite Suspense (cacheComponents).
export default function Page({ params }: Props) {
  return (
    <Suspense>
      <SolutionPage params={params} />
    </Suspense>
  );
}

async function SolutionPage({ params }: Pick<Props, 'params'>) {
  const { locale, slug } = await params;
  const solution = findSolutionBySlug(slug, locale as Locale);
  if (!solution) notFound();

  const t = await getTranslations('solutions');
  const name = t(solution.id);
  const route = { solutionId: solution.id };
  const content = getSolutionsContent(locale as Locale);
  const item = content.items.find((entry) => entry.id === solution.id);
  if (!item) notFound();
  const cta = getCtaContent(locale as Locale);

  const { labels } = content;

  // Données structurées : le service décrit et sa place dans le site (PRD, section 9.4).
  const pages = await getTranslations('pages');
  const url = (target: Parameters<typeof pathFor>[0]) => siteUrl + pathFor(target, locale as Locale);
  const breadcrumb = [
    { name: siteName, item: url({ path: '/' }) },
    { name: pages('solutions'), item: url({ path: '/solutions' }) },
    { name, item: url(route) },
  ];

  return (
    <PageShell route={route}>
      <JsonLd data={{ '@type': 'Service', name, description: item.paragraphs[0], url: url(route), provider: { '@type': 'Organization', name: siteName, url: siteUrl } }} />
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumb.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, ...entry })),
        }}
      />
      <PageBody label={solution.id} title={name} centered>
        <div className="flex flex-wrap items-center gap-8">
          {/* Même nom que le glyphe de la carte de la page Solutions (transition de page). */}
          <span className="[--gw:2]"><ViewTransition name={`glyph-${solution.id}`}><Glyph id={solution.id} size={72} /></ViewTransition></span>
          <TraceBreadcrumb current={solution.id} label={labels.breadcrumb} />
        </div>

        {/* Même ouverture pour les six domaines : titre, filet, texte, puis l'écran animé du domaine. */}
        <SolutionIntro title={item.title} scene={<SolutionScene id={solution.id} locale={locale as Locale} />}>
          <p className="t-lead max-w-[68ch]">{item.hook}</p>
          {item.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[68ch] text-ink-muted">{paragraph}</p>
          ))}
        </SolutionIntro>

        {item.capabilityGroups.map((group) => (
          <CapabilityList key={group.label} group={group} conditionLabel={labels.feasibility} />
        ))}

        <ExampleBlock label={labels.example} paragraphs={item.example} />
        <Goal text={item.goal} />

        {item.feasibility && (
          <div className="grid gap-6">
            <h2 className="t-h2">{item.feasibility.title}</h2>
            {item.feasibility.intro.map((paragraph) => <p key={paragraph} className="max-w-[68ch]">{paragraph}</p>)}
            <ul className="bullets grid gap-1">
              {item.feasibility.items.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
            <ConditionNote label={labels.feasibility} text={item.feasibility.condition} />
          </div>
        )}

        <SolutionNav current={solution.id} previousLabel={labels.previous} nextLabel={labels.next} />
      </PageBody>
      <CtaBanner {...cta} />
    </PageShell>
  );
}
