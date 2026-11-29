/**
 * fields.tsx — Champs de formulaire (design system, section 7.15).
 * Libellé toujours visible au-dessus du champ, mention « facultatif »,
 * aide et message d'erreur reliés au champ. Importés par les formulaires,
 * qui sont des composants client.
 */
import type { ComponentProps, ReactNode, Ref } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import type { FieldText } from '@/content/types';
import { AlertIcon } from '../icons';

interface FieldProps {
  id: string;
  text: FieldText;
  /** Mention « facultatif » ; absente pour un champ obligatoire. */
  optional?: string;
  /** Message d'erreur, déjà traduit. */
  error?: string;
  /** Liaison du champ avec React Hook Form. */
  registration: UseFormRegisterReturn;
}

/** Identifiants de l'aide et de l'erreur d'un champ, pour `aria-describedby`. */
function describedBy(id: string, text: FieldText, error?: string): string | undefined {
  return [text.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
}

/** Libellé d'un champ, suivi de la mention « facultatif » s'il y a lieu. */
function LabelText({ text, optional }: Pick<FieldProps, 'text' | 'optional'>) {
  return <>{text.label}{optional && <span className="opt"> — {optional}</span>}</>;
}

/** Message d'erreur sous un champ, précédé de l'icône d'alerte. */
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span className="field-error" id={`${id}-error`} role="alert">
      <AlertIcon size={16} />
      {message}
    </span>
  );
}

/** Enveloppe d'un champ : libellé, aide, champ, erreur. */
function Field({ id, text, optional, error, children }: Omit<FieldProps, 'registration'> & { children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}><LabelText text={text} optional={optional} /></label>
      {text.hint && <span className="field-hint" id={`${id}-hint`}>{text.hint}</span>}
      {children}
      <FieldError id={id} message={error} />
    </div>
  );
}

/** Champ de texte d'une ligne. */
export function TextField({ id, text, optional, error, registration, ...input }: Omit<FieldProps, 'registration'> & { registration?: UseFormRegisterReturn } & ComponentProps<'input'>) {
  return (
    <Field id={id} text={text} optional={optional} error={error}>
      <input id={id} className="field-input" aria-invalid={Boolean(error)} aria-describedby={describedBy(id, text, error)} {...input} {...registration} />
    </Field>
  );
}

interface TextAreaProps extends Omit<FieldProps, 'registration'> {
  registration: Pick<ComponentProps<'textarea'>, 'name' | 'ref' | 'onChange' | 'onBlur'>;
  value?: string;
  maxLength: number;
  /** Nombre de caractères restants et son libellé, affichés sous le champ. */
  remaining: string;
}

/** Texte long, avec le nombre de caractères restants. */
export function TextArea({ id, text, error, registration, maxLength, remaining, value }: TextAreaProps) {
  const describedByIds = [describedBy(id, text, error), `${id}-count`].filter(Boolean).join(' ');
  return (
    <Field id={id} text={text} error={error}>
      <textarea id={id} rows={5} maxLength={maxLength} aria-invalid={Boolean(error)} aria-describedby={describedByIds} {...registration} value={value} />
      <span className="field-hint" id={`${id}-count`}>{remaining}</span>
    </Field>
  );
}

export interface Option {
  value: string;
  label: string;
}

interface ChoiceGroupProps {
  id: string;
  titleId: string;
  options: Option[];
  selected: string[];
  multiple: boolean;
  hint?: string;
  error?: string;
  limit?: number;
  firstRef: Ref<HTMLInputElement>;
  onSelect: (value: string) => void;
}

/** Affiche des choix natifs rattachés à la question visible. */
export function ChoiceGroup({ id, titleId, options, selected, multiple, hint, error, limit, firstRef, onSelect }: ChoiceGroupProps) {
  const description = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <fieldset className="field" aria-labelledby={titleId} aria-describedby={description}>
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      <div className="assessment-options grid grid-cols-1 gap-2">
        {options.map(({ value, label }, index) => {
          const checked = selected.includes(value);
          return (
            <label className="check" key={value}>
              <input
                ref={index === 0 ? firstRef : undefined}
                type={multiple ? 'checkbox' : 'radio'}
                name={id}
                value={value}
                checked={checked}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                disabled={limit !== undefined && selected.length >= limit && !checked}
                onChange={() => onSelect(value)}
              />
              <span>{label}</span>
            </label>
          );
        })}
      </div>
      <FieldError id={id} message={error} />
    </fieldset>
  );
}
