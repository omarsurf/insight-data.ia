'use client';

/**
 * assessment-form.tsx — Navigation, validation et envoi du questionnaire
 * de diagnostic, avec un seul écran de saisie visible à la fois.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useController, useForm, useWatch } from 'react-hook-form';
import type { AssessmentFormContent, FormCommonContent, TitledText } from '@/content/types';
import type { Locale } from '@/i18n/routing';
import { submitAssessment, type SubmitResult } from '@/lib/forms/actions';
import {
  allowsMultiple, assessmentMessageLimit, assessmentSteps, choices, commonQuestions, exclusiveChoice,
  otherChoice, otherLimit, priorityLimit, requiresAnswer, topics, type Answer, type AssessmentStep, type QuestionId, type Topic,
} from '@/lib/forms/assessment';
import { assessmentAnswerText, type SectorLabels } from '@/lib/forms/assessment-text';
import {
  assessmentDraftSchema, assessmentIdentitySchema, assessmentSchema, questionError, type FormErrorCode,
} from '@/lib/forms/schema';
import { assessmentIdentityFields, codeResolver, emptyAssessment, migrateAssessmentDraft, type AssessmentValues } from '@/lib/forms/values';
import { ChoiceGroup, TextArea, TextField } from './fields';
import { Consent, SubmitRow, Trap } from './form-parts';
import { useDraft } from './use-draft';
import { useUrlStep } from './use-url-step';

interface AssessmentFormProps {
  locale: Locale;
  common: FormCommonContent;
  text: AssessmentFormContent;
  sectors: SectorLabels;
  /** Les quatre phases du diagnostic, affichées après l'envoi. */
  phases: TitledText[];
  contactLine: ReactNode;
}

const emptyAnswer: Answer = { selected: [], other: '' };
const titleId = 'diagnostic-step-title';

/** Rattache chaque écran à l'un des trois repères de progression. */
function stageOf(step: AssessmentStep): number {
  if (step === 'identity' || step === 'review') return 2;
  return commonQuestions.some((question) => question === step) ? 0 : 1;
}

/** Renvoie l’index maximal accessible selon les réponses et les coordonnées. */
function reachableIndex(requestedStep: number, { answers, priorities, name, company, email, phone }: Pick<AssessmentValues, 'answers' | 'priorities' | 'name' | 'company' | 'email' | 'phone'>): number {
  const steps = assessmentSteps(answers, priorities);
  const incomplete = steps.findIndex((step) => {
    if (step === 'review' || step === 'priorities') return false;
    if (step === 'identity') return !assessmentIdentitySchema.safeParse({ name, company, email, phone }).success;
    return Boolean(questionError(step, answers[step]));
  });
  return Math.min(requestedStep - 1, incomplete < 0 ? steps.length - 1 : incomplete);
}

/** Résout le questionnaire dans l'ordre courant, y compris après un retour ou un rechargement. */
export function AssessmentForm({ locale, common, text, sectors, phases, contactLine }: AssessmentFormProps) {
  const form = useForm<AssessmentValues>({ defaultValues: emptyAssessment, resolver: codeResolver(assessmentDraftSchema) });
  const { register, control, formState: { errors, isSubmitting } } = form;
  const answers = useWatch({ control, name: 'answers' });
  const priorities = useWatch({ control, name: 'priorities' });
  const { field: message } = useController({ control, name: 'message' });
  const [outcome, setOutcome] = useState<SubmitResult | null>(null);
  const [attemptedStep, setAttemptedStep] = useState<AssessmentStep | null>(null);

  const [requestedStep, goToStep] = useUrlStep();
  const steps = assessmentSteps(answers, priorities);
  const [name, company, email, phone] = useWatch({ control, name: assessmentIdentityFields });
  const clearDraft = useDraft('diagnostic', form, emptyAssessment, migrateAssessmentDraft);
  const index = reachableIndex(requestedStep, { answers, priorities, name, company, email, phone });

  // La restauration précède cet effet ; getValues lit déjà le brouillon restauré.
  useEffect(() => {
    const actualStep = reachableIndex(requestedStep, form.getValues()) + 1;
    if (requestedStep !== actualStep) goToStep(actualStep, true);
  }, [form, requestedStep, goToStep, index]);

  const step = steps[index];
  const isSent = outcome === 'sent';
  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstChoiceRef = useRef<HTMLInputElement>(null);
  const otherRef = useRef<HTMLInputElement>(null);
  const hasMounted = useRef(false);

  // Le titre focalisé annonce le nouvel écran et l'amène dans le panneau visible.
  useEffect(() => {
    if (hasMounted.current) titleRef.current?.focus();
    hasMounted.current = true;
  }, [step, isSent]);

  const questionId = step === 'identity' || step === 'review' || step === 'priorities' ? null : step;
  const question = questionId && text.questions[questionId];
  const questionLabels: Record<string, string> = questionId === 'sector' ? sectors : (question?.options ?? {});
  const answer = (questionId && answers[questionId]) || emptyAnswer;
  const canChooseSeveral = questionId !== null && allowsMultiple(questionId);
  const error = questionId && attemptedStep === step ? questionError(questionId, answer) : undefined;
  const pickedTopics = topics.filter((topic) => answers.interests?.selected.includes(topic));
  const stage = stageOf(step);
  const generatedMessage = step === 'review'
    ? `${text.opening}\n\n${assessmentAnswerText(answers, priorities, text, sectors)}`
    : '';
  const request = message.value ?? generatedMessage;

  /** Retrouve le message traduit d'un champ de coordonnées ou de relecture. */
  const errorOf = (field: keyof AssessmentValues) => {
    const code = errors[field]?.message as FormErrorCode | undefined;
    return code && common.errors[code];
  };

  /** Associe un champ natif à son libellé traduit et à sa validation. */
  const fieldOf = (field: keyof typeof text.fields) => ({
    id: `diagnostic-${field}`,
    text: text.fields[field],
    error: errorOf(field),
    registration: register(field),
  });

  /** Mémorise la réponse et retire les priorités dont le sujet vient d'être décoché. */
  function updateAnswer(id: QuestionId, next: Answer) {
    form.setValue('answers', { ...answers, [id]: next });
    if (id === 'interests') {
      form.setValue('priorities', priorities.filter((topic) => next.selected.includes(topic)));
    }
  }

  /** Applique le choix unique ou multiple et les réponses mutuellement exclusives. */
  function selectAnswer(id: QuestionId, value: string) {
    const exclusive = exclusiveChoice(id);
    let selected = [value];
    if (allowsMultiple(id)) {
      if (answer.selected.includes(value)) selected = answer.selected.filter((item) => item !== value);
      else if (value !== exclusive) selected = [...answer.selected.filter((item) => item !== exclusive), value];
    }
    updateAnswer(id, { selected, other: selected.includes(otherChoice) ? answer.other : '' });
  }

  /** Ajoute ou retire un sujet à approfondir dans la limite annoncée. */
  function selectPriority(topic: Topic) {
    if (priorities.includes(topic)) form.setValue('priorities', priorities.filter((item) => item !== topic));
    else if (priorities.length < priorityLimit) form.setValue('priorities', [...priorities, topic]);
  }

  /** Change de question et retire les erreurs de l'écran quitté. */
  function navigate(next: number) {
    setAttemptedStep(null);
    form.clearErrors();
    goToStep(next);
  }

  /** Vérifie le brouillon, puis envoie le texte affiché avec les réponses actives. */
  const send = form.handleSubmit(async (data) => {
    const activeAnswers = Object.fromEntries(
      Object.entries(data.answers).filter(([id]) => steps.some((screen) => screen === id)),
    );
    const payload = { ...data, answers: activeAnswers, message: request };
    if (!assessmentSchema.safeParse(payload).success) {
      setOutcome('invalid');
      return;
    }
    let result: SubmitResult = 'failed';
    try {
      result = await submitAssessment(payload, locale);
    } catch {
      // La saisie reste disponible si le serveur n'est pas joignable.
    }
    if (result === 'sent') clearDraft();
    setOutcome(result);
  });

  /** Valide l'écran courant avant d'avancer ou de transmettre la demande. */
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 'review') return send(event);
    if (step === 'identity' && !await form.trigger(assessmentIdentityFields, { shouldFocus: true })) return;
    if (questionId) {
      const invalid = questionError(questionId, answer);
      if (invalid) {
        setAttemptedStep(step);
        (invalid.field === 'other' ? otherRef : firstChoiceRef).current?.focus();
        return;
      }
    }
    navigate(index + 2);
  }

  if (isSent) {
    return (
      <div className="assessment-step grid gap-6">
        <h2 ref={titleRef} tabIndex={-1} className="t-h2 outline-none">{text.confirmation.title}</h2>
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

  const title = question ? question.title : step === 'identity' ? text.identity : step === 'review' ? text.review : text.priorities.title;
  let nextLabel = text.next;
  if (step === 'review') nextLabel = text.submit;
  else if (step === 'priorities' && priorities.length === 0) nextLabel = text.priorities.skip;
  else if (questionId && !requiresAnswer(questionId) && answer.selected.length === 0) nextLabel = text.skip;

  return (
    <form className="needs-script grid gap-6" noValidate onSubmit={onSubmit}>
      <ol className="steps" aria-label={text.progress}>
        {text.stages.map((name, stageIndex) => (
          <li
            key={name}
            className={stageIndex < stage ? 'is-done' : stageIndex === stage ? 'is-current' : undefined}
            aria-current={stageIndex === stage ? 'step' : undefined}
          >
            {name}
          </li>
        ))}
      </ol>
      <div key={step} className="assessment-step grid gap-4">
        <h2 id={titleId} ref={titleRef} tabIndex={-1} className="t-h2 outline-none">{title}</h2>

        {questionId && question && (
          <>
            <ChoiceGroup
              key={questionId}
              id={`diagnostic-${questionId}`}
              titleId={titleId}
              options={[
                ...choices[questionId].map((value) => ({ value, label: questionLabels[value] })),
                { value: otherChoice, label: text.other.option },
              ]}
              selected={answer.selected}
              multiple={canChooseSeveral}
              hint={canChooseSeveral ? text.chooseSeveral : !requiresAnswer(questionId) ? common.optional : undefined}
              error={error?.field === 'selected' ? common.errors[error.code] : undefined}
              firstRef={firstChoiceRef}
              onSelect={(value) => selectAnswer(questionId, value)}
            />
            {answer.selected.includes(otherChoice) && (
              <TextField
                id="diagnostic-other"
                text={text.other}
                error={error?.field === 'other' ? common.errors[error.code] : undefined}
                value={answer.other}
                maxLength={otherLimit}
                ref={otherRef}
                onChange={(event) => updateAnswer(questionId, { ...answer, other: event.target.value })}
              />
            )}
          </>
        )}
        {step === 'priorities' && (
          <ChoiceGroup
            id="diagnostic-priorities"
            titleId={titleId}
            options={pickedTopics.map((topic) => ({ value: topic, label: text.questions.interests.options[topic] }))}
            selected={priorities}
            multiple
            hint={text.priorities.hint}
            limit={priorityLimit}
            firstRef={firstChoiceRef}
            onSelect={(value) => {
              const topic = pickedTopics.find((item) => item === value);
              if (topic) selectPriority(topic);
            }}
          />
        )}
        {step === 'identity' && (
          <>
            <TextField {...fieldOf('name')} autoComplete="name" />
            <TextField {...fieldOf('company')} autoComplete="organization" />
            <TextField {...fieldOf('email')} type="email" inputMode="email" autoComplete="email" />
            <TextField {...fieldOf('phone')} optional={common.optional} type="tel" inputMode="tel" autoComplete="tel" />
          </>
        )}
        {step === 'review' && (
          <>
            <TextArea
              id="diagnostic-message"
              text={text.fields.message}
              error={errorOf('message')}
              registration={message}
              value={request}
              maxLength={assessmentMessageLimit}
              remaining={`${assessmentMessageLimit - request.length} ${common.remaining}`}
            />
            {message.value !== null && message.value !== generatedMessage && (
              <button type="button" className="form-link justify-self-start" onClick={() => {
                message.onChange(null);
                form.clearErrors('message');
                form.setFocus('message');
              }}>{text.regenerate}</button>
            )}
            <Consent
              id="diagnostic-consent"
              label={common.consent}
              error={errorOf('consent')}
              registration={register('consent')}
            />
          </>
        )}
      </div>
      <Trap registration={register('website')} />
      <div className="grid gap-4 border-t border-rule pt-4 [&_.btn-primary]:ms-auto">
        <SubmitRow
          common={common}
          label={nextLabel}
          isSubmitting={isSubmitting}
          hasFailed={step === 'review' && outcome !== null}
          contactLine={contactLine}
        >
          {index > 0 && (
            <button type="button" className="btn btn-outline" disabled={isSubmitting} onClick={() => navigate(index)}>
              {text.back}
            </button>
          )}
        </SubmitRow>
      </div>
    </form>
  );
}
