/**
 * page.tsx — Page « Contact ».
 * Texte de la section 11 du texte source, coordonnées et formulaire court
 * (PRD, sections 6.3 et 8). L'adresse e-mail est affichée avant le formulaire.
 */
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { ContactForm } from '@/components/forms/contact-form';
import { ContactLine, FormPanel } from '@/components/forms/form-panel';
import { PageBody } from '@/components/page-header';
import { PageShell } from '@/components/page-shell';
import { getContactContent, getFormsContent } from '@/content';
import type { Locale } from '@/i18n/routing';
import { buildMetadata } from '@/lib/metadata';
import type { PageRoute } from '@/lib/routes';

const route: PageRoute = { path: '/contact' };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return buildMetadata(route, (await getLocale()) as Locale, t('pages.contact'), t('descriptions.contact'));
}

export default async function Page() {
  const locale = (await getLocale()) as Locale;
  const content = getContactContent(locale);
  const forms = getFormsContent(locale);
  const t = await getTranslations('pages');

  return (
    <PageShell route={route}>
      <div className="contact-page">
        <PageBody label={content.label} title={content.title} centered>
          <div className="grid gap-8">
            {content.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 't-lead' : 'text-ink-muted'}>{paragraph}</p>
            ))}
            <div className="contact-direct"><ContactLine /></div>
          </div>
          <FormPanel title={t('formContact')} noScript={forms.common.noScript}>
            <ContactForm
              locale={locale}
              common={forms.common}
              text={forms.contact}
              contactLine={<ContactLine />}
            />
          </FormPanel>
        </PageBody>
      </div>
    </PageShell>
  );
}
