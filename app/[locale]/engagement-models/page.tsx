/**
 * page.tsx — Page « Collaboration ».
 * Les quatre modalités de collaboration et les formes d'engagement (PRD, section 6.3).
 */
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { CtaBanner } from '@/components/cta-banner';
import { PageBody } from '@/components/page-header';
import { PageShell } from '@/components/page-shell';
import { TitledList } from '@/components/titled-list';
import { getCollaborationContent, getCtaContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/metadata';
import type { PageRoute } from '@/lib/routes';

const route: PageRoute = { path: '/engagement-models' };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return buildMetadata(route, (await getLocale()) as Locale, t('pages.collaboration'), t('descriptions.collaboration'));
}

export default async function Page() {
  const locale = (await getLocale()) as Locale;
  const content = getCollaborationContent(locale);
  const cta = getCtaContent(locale);

  return (
    <PageShell route={route}>
      <PageBody label={content.intro.label} title={content.intro.title}>
        <div className="grid gap-6">
          {content.intro.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="t-lead max-w-[68ch]">{paragraph}</p>
          ))}
        </div>
        <div className="scene-texture">
          <TitledList items={content.items} headingLevel={2} />
        </div>
        <div className="grid gap-6">
          {content.outro.map((paragraph) => (
            <p key={paragraph} className="max-w-[68ch]">{paragraph}</p>
          ))}
        </div>
      </PageBody>
      <CtaBanner {...cta} />
    </PageShell>
  );
}
