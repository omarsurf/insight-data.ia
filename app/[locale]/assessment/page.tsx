/**
 * page.tsx — Page « Diagnostic gratuit ».
 * Introduction courte et questionnaire centré, puis description du
 * diagnostic dans un volet dépliable (PRD, sections 6.3 et 8).
 */
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { ConditionNote } from '@/components/blocks';
import { AssessmentForm } from '@/components/forms/assessment-form';
import { ContactLine, FormPanel } from '@/components/forms/form-panel';
import { ChevronIcon } from '@/components/icons';
import { PageShell } from '@/components/page-shell';
import { getAssessmentContent, getFormsContent, getIndustriesContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/metadata';
import type { PageRoute } from '@/lib/routes';

const route: PageRoute = { path: '/assessment' };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return buildMetadata(route, (await getLocale()) as Locale, t('pages.assessment'), t('descriptions.assessment'));
}

export default async function Page() {
  const locale = (await getLocale()) as Locale;
  const content = getAssessmentContent(locale);
  const forms = getFormsContent(locale);
  const industries = getIndustriesContent(locale);
  const { intro, lead, detailsLabel, receive, process, scope } = content;
  const sectors = Object.fromEntries(industries.items.map((item, index) => [String(index + 1), item.title]));

  return (
    <PageShell route={route}>
      <div className="wrap pt-8 sm:pt-12">
        <div className="mx-auto grid max-w-2xl gap-6 sm:gap-8">
          <header className="grid justify-items-center gap-3 text-center">
            <h1 className="t-h1">{intro.label}</h1>
            <p className="max-w-prose text-ink-muted">{lead}</p>
          </header>

          <div id="demande">
            <FormPanel noScript={forms.common.noScript}>
              <AssessmentForm
                locale={locale}
                common={forms.common}
                text={forms.assessment}
                sectors={sectors}
                phases={process.steps}
                contactLine={<ContactLine />}
              />
            </FormPanel>
          </div>

          <details className="group border-t border-rule">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 t-small text-ink-muted hover:text-ink [&::-webkit-details-marker]:hidden">
              {detailsLabel}
              <ChevronIcon className="shrink-0 group-open:rotate-180" />
            </summary>
            <div className="grid gap-8 pt-4">
              <section className="grid gap-4" aria-labelledby="includes-title">
                <h2 id="includes-title" className="t-h3">{intro.includesTitle}</h2>
                <ul>
                  {intro.items.map((item) => (
                    <li key={item.title} className="grid gap-1 border-b border-rule py-4">
                      <span className="font-bold">{item.title}</span>
                      <span className="t-small text-ink-muted">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="grid gap-4" aria-labelledby="receive-title">
                <h2 id="receive-title" className="t-h3">{receive.title}</h2>
                <p>{receive.intro}</p>
                <ul className="bullets grid gap-1">
                  {receive.items.map((entry) => <li key={entry}>{entry}</li>)}
                </ul>
              </section>

              <section className="grid gap-4" aria-labelledby="process-title">
                <h2 id="process-title" className="t-h3">{process.title}</h2>
                <ol>
                  {process.steps.map((step) => (
                    <li key={step.title} className="grid gap-1 border-b border-rule py-4">
                      <span className="font-bold">{step.title}</span>
                      <span className="t-small text-ink-muted">{step.text}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <ConditionNote label={scope.label} text={scope.text} />
            </div>
          </details>
        </div>
      </div>
    </PageShell>
  );
}
