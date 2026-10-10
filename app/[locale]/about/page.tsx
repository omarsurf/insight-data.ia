/**
 * page.tsx — Page « À propos ».
 * Le constat, la conviction, la manière de travailler et qui porte
 * l'entreprise (PRD, section 6.3). Ne reprend ni l'accueil ni le catalogue
 * des services.
 */
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { CtaBanner } from '@/components/cta-banner';
import { Refusals } from '@/components/blocks';
import { ArrowLink } from '@/components/button-link';
import { PageBody } from '@/components/page-header';
import { PagePlaceholder } from '@/components/page-placeholder';
import { PageShell } from '@/components/page-shell';
import { Section } from '@/components/section';
import { TitledList } from '@/components/titled-list';
import { getAboutContent, getCtaContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/metadata';
import type { PageRoute } from '@/lib/routes';

const route: PageRoute = { path: '/about' };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages');
  return buildMetadata(route, (await getLocale()) as Locale, t('about'));
}

export default async function Page() {
  const locale = (await getLocale()) as Locale;
  const content = getAboutContent(locale);
  const cta = getCtaContent(locale);

  // Tant que la version anglaise n'est pas rédigée (phase 5), titre provisoire.
  if (!content) {
    const t = await getTranslations('pages');
    return (
      <PageShell route={route}>
        <PagePlaceholder title={t('about')} />
      </PageShell>
    );
  }

  const { conviction, practice, founder } = content;

  return (
    <PageShell route={route}>
      <PageBody label={content.label} title={content.title}>
        <p className="t-lead max-w-[68ch]">{content.observation}</p>
      </PageBody>

      <Section intro={conviction} id="conviction-title">
        <Refusals items={conviction.refusals} />
        <p className="max-w-[68ch]">{conviction.closing}</p>
      </Section>

      <Section intro={practice} id="practice-title">
        <div className="grid gap-6">
          <p className="max-w-[68ch]">{practice.listIntro}</p>
          <ul className="bullets grid gap-1">
            {practice.items.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </div>
        <TitledList items={practice.assurances} headingLevel={3} />
        <ArrowLink href="/methodology">{practice.link}</ArrowLink>
      </Section>

      <Section intro={founder} id="founder-title" />

      {cta && <CtaBanner {...cta} />}
    </PageShell>
  );
}
