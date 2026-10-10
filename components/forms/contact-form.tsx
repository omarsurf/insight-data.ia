'use client';

/**
 * contact-form.tsx — Formulaire de contact, en une étape (PRD, section 8.1).
 * Composant client : saisie, validation, conservation dans l'onglet, envoi
 * au serveur, puis accusé de réception.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { ContactFormContent, FormCommonContent } from '@/content/types';
import type { Locale } from '@/i18n/routing';
import { submitContact, type SubmitResult } from '@/lib/forms/actions';
import { contactSchema, longTextLimit, type FormErrorCode } from '@/lib/forms/schema';
import { codeResolver, emptyContact, type ContactValues } from '@/lib/forms/values';
import { CheckIcon } from '../icons';
import { TextArea, TextField } from './fields';
import { Consent, SubmitRow, Trap } from './form-parts';
import { useDraft } from './use-draft';

interface ContactFormProps {
  locale: Locale;
  common: FormCommonContent;
  text: ContactFormContent;
  privacyLink: ReactNode;
  contactLine: ReactNode;
}

export function ContactForm({ locale, common, text, privacyLink, contactLine }: ContactFormProps) {
  const form = useForm<ContactValues>({ defaultValues: emptyContact, resolver: codeResolver(contactSchema) });
  const { register, control, formState: { errors, isSubmitting } } = form;
  const clearDraft = useDraft('contact', form, emptyContact);
  const message = useWatch({ control, name: 'message' });
  const [outcome, setOutcome] = useState<SubmitResult | null>(null);

  // L'accusé de réception reçoit le focus, pour être annoncé.
  const receiptRef = useRef<HTMLParagraphElement>(null);
  const isSent = outcome === 'sent';
  useEffect(() => {
    if (isSent) receiptRef.current?.focus();
  }, [isSent]);

  /** Message traduit de l'erreur d'un champ, s'il en a une. */
  const errorOf = (field: keyof ContactValues) => {
    const code = errors[field]?.message as FormErrorCode | undefined;
    return code && common.errors[code];
  };
  /** Propriétés communes à tous les champs. */
  const fieldOf = (field: keyof typeof text.fields) => ({
    id: `contact-${field}`,
    text: text.fields[field],
    error: errorOf(field),
    registration: register(field),
  });

  const send = form.handleSubmit(async (data) => {
    let result: SubmitResult = 'failed';
    try {
      result = await submitContact(data, locale);
    } catch {
      // Réseau coupé ou serveur injoignable : même traitement qu'un échec d'envoi (règle F6).
    }
    if (result === 'sent') clearDraft();
    setOutcome(result);
  });

  if (isSent) {
    return (
      <p ref={receiptRef} tabIndex={-1} className="flex items-start gap-3 outline-none">
        <CheckIcon className="mt-1 flex-none text-success" />
        {text.confirmation}
      </p>
    );
  }

  return (
    <form className="needs-script grid gap-6" noValidate onSubmit={send}>
      <TextField {...fieldOf('name')} autoComplete="name" />
      <TextField {...fieldOf('email')} type="email" inputMode="email" autoComplete="email" />
      <TextArea {...fieldOf('message')} maxLength={longTextLimit} remaining={`${longTextLimit - message.length} ${common.remaining}`} />
      <Consent
        id="contact-consent"
        label={common.consent}
        error={errorOf('consent')}
        registration={register('consent')}
        privacyLink={privacyLink}
      />
      <Trap registration={register('website')} />
      <SubmitRow common={common} label={text.submit} isSubmitting={isSubmitting} hasFailed={outcome !== null} contactLine={contactLine} />
    </form>
  );
}
