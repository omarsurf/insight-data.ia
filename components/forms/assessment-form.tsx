'use client';

/**
 * assessment-form.tsx — Formulaire de diagnostic, en trois étapes de saisie
 * (PRD, section 8). Composant client : saisie, validation à chaque étape,
 * étape tenue dans l'URL, conservation dans l'onglet, puis envoi au serveur
 * et écran de confirmation.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { AssessmentFormContent, FormCommonContent, TitledText } from '@/content/types';
import type { Locale } from '@/i18n/routing';
import { submitAssessment, type SubmitResult } from '@/lib/forms/actions';
import { assessmentSchema, firstIncompleteStep, longTextLimit, sizeIds, toolIds, type FormErrorCode } from '@/lib/forms/schema';
import { assessmentStepFields, codeResolver, emptyAssessment, type AssessmentValues } from '@/lib/forms/values';
import { CheckGroup, SelectField, TextArea, TextField, type Option } from './fields';
import { Consent, SubmitRow, Trap } from './form-parts';
import { useDraft } from './use-draft';
import { useUrlStep } from './use-url-step';

interface AssessmentFormProps {
  locale: Locale;
  common: FormCommonContent;
  text: AssessmentFormContent;
  /** Les six secteurs, puis « Autre ». */
  sectors: Option[];
  /** Les six domaines de solutions. */
  domains: Option[];
  /** Les quatre phases du diagnostic, pour l'écran de confirmation. */
  phases: TitledText[];
  privacyLink: ReactNode;
  contactLine: ReactNode;
}

const lastStep = assessmentStepFields.length;

export function AssessmentForm({ locale, common, text, sectors, domains, phases, privacyLink, contactLine }: AssessmentFormProps) {
  const form = useForm<AssessmentValues>({ defaultValues: emptyAssessment, resolver: codeResolver(assessmentSchema) });
  const { register, control, formState: { errors, isSubmitting } } = form;
  const clearDraft = useDraft('diagnostic', form, emptyAssessment);
  const values = useWatch({ control });
  const [outcome, setOutcome] = useState<SubmitResult | null>(null);

  // Une étape demandée par l'URL n'est atteinte que si les précédentes sont valides.
  const [requestedStep, goToStep] = useUrlStep();
  const step = Math.min(requestedStep, firstIncompleteStep(values));

  // À chaque changement d'étape, et à la confirmation, le focus va sur le titre (règle F2).
  const titleRef = useRef<HTMLHeadingElement>(null);
  const hasMounted = useRef(false);
  const isSent = outcome === 'sent';
  useEffect(() => {
    if (hasMounted.current) titleRef.current?.focus();
    hasMounted.current = true;
  }, [step, isSent]);

  /** Message traduit de l'erreur d'un champ, s'il en a une. */
  const errorOf = (field: keyof AssessmentValues) => {
    const code = errors[field]?.message as FormErrorCode | undefined;
    return code && common.errors[code];
  };
  /** Propriétés communes à tous les champs. */
  const fieldOf = (field: keyof typeof text.fields) => ({
    id: `diagnostic-${field}`,
    text: text.fields[field],
    error: errorOf(field),
    registration: register(field),
  });

  /** Valide l'étape courante ; en cas d'erreur, le focus va sur le premier champ fautif. */
  const goNext = async () => {
    if (await form.trigger(assessmentStepFields[step - 1], { shouldFocus: true })) goToStep(step + 1);
  };

  const send = form.handleSubmit(async (data) => {
    let result: SubmitResult = 'failed';
    try {
      result = await submitAssessment(data, locale);
    } catch {
      // Réseau coupé ou serveur injoignable : même traitement qu'un échec d'envoi (règle F6).
    }
    if (result === 'sent') clearDraft();
    setOutcome(result);
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (step === lastStep) return send(event);
    event.preventDefault();
    return goNext();
  };

  if (isSent) {
    return (
      <div className="grid gap-6">
        <h3 ref={titleRef} tabIndex={-1} className="t-lead font-bold outline-none">{text.confirmation.title}</h3>
        <ol className="phases">
          {phases.map((phase) => (
            <li key={phase.title}>
              <span className="font-bold">{phase.title}</span>
              <span className="t-small text-ink-muted">{phase.text}</span>
            </li>
          ))}
        </ol>
        <p>{text.confirmation.text}</p>
      </div>
    );
  }

  const remaining = longTextLimit - (values.challenges?.length ?? 0);

  return (
    <form className="needs-script grid gap-6" noValidate onSubmit={onSubmit}>
      <ol className="steps" aria-label={text.progress}>
        {text.steps.map((name, index) => (
          <li
            key={name}
            className={index + 1 < step ? 'is-done' : index + 1 === step ? 'is-current' : undefined}
            aria-current={index + 1 === step ? 'step' : undefined}
          >
            {name}
          </li>
        ))}
      </ol>
      <h3 ref={titleRef} tabIndex={-1} className="t-lead font-bold outline-none">{text.steps[step - 1]}</h3>

      {step === 1 && (
        <>
          <TextField {...fieldOf('name')} autoComplete="name" />
          <TextField {...fieldOf('email')} type="email" inputMode="email" autoComplete="email" />
          <TextField {...fieldOf('phone')} optional={common.optional} type="tel" inputMode="tel" autoComplete="tel" />
          <TextField {...fieldOf('company')} autoComplete="organization" />
          <TextField {...fieldOf('role')} optional={common.optional} autoComplete="organization-title" />
        </>
      )}

      {step === 2 && (
        <>
          <SelectField {...fieldOf('sector')} choose={common.choose} options={sectors} />
          {values.sector === 'other' && <TextField {...fieldOf('sectorOther')} optional={common.optional} />}
          <SelectField
            {...fieldOf('size')}
            choose={common.choose}
            options={sizeIds.map((id) => ({ value: id, label: text.sizes[id] }))}
          />
          <CheckGroup
            {...fieldOf('tools')}
            optional={common.optional}
            options={toolIds.map((id) => ({ value: id, label: text.tools[id] }))}
          />
        </>
      )}

      {step === lastStep && (
        <>
          <CheckGroup {...fieldOf('domains')} options={domains} />
          <TextArea {...fieldOf('challenges')} maxLength={longTextLimit} remaining={`${remaining} ${common.remaining}`} />
          <Consent
            id="diagnostic-consent"
            label={common.consent}
            error={errorOf('consent')}
            registration={register('consent')}
            privacyLink={privacyLink}
          />
        </>
      )}

      <Trap registration={register('website')} />
      <SubmitRow
        common={common}
        label={step === lastStep ? text.submit : text.next}
        isSubmitting={isSubmitting}
        hasFailed={outcome !== null}
        contactLine={contactLine}
      >
        {step > 1 && <button type="button" className="btn btn-outline" onClick={() => goToStep(step - 1)}>{text.back}</button>}
      </SubmitRow>
    </form>
  );
}
