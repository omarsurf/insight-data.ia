/**
 * sections.tsx — Les sections de l'accueil autour de la scène du parcours :
 * la section combinée situations → résultats, l'aperçu de la méthode et la
 * preuve (refus et situations typiques).
 */
import type { HomeContent, ProblemOutcomesContent } from '@/content/types';
import { ExampleBlock, Refusals } from '../blocks';
import { ArrowLink } from '../button-link';
import { Section } from '../section';

/**
 * Section éditoriale fusionnant les six situations typiques et leurs
 * résultats concrets. Chaque transformation est une ligne : domaine, puis
 * situation (muted) → connecteur cyan → résultat (lumineux).
 */
export function ProblemOutcomes({ content }: { content: ProblemOutcomesContent }) {
  return (
    <section className="po-section scene-texture" aria-labelledby="po-title">
      <div className="wrap">
        <div className="po-header reveal">
          <p className="label">{content.label}</p>
          <h2 id="po-title" className="t-h2 po-title">{content.title}</h2>
          <p className="t-lead po-intro">{content.intro}</p>
        </div>

        <ol className="po-list">
          {content.items.map((item, index) => (
            <li key={item.situation} className="po-item reveal">
              {/* Le numéro et le tiret sont décoratifs : la liste numérote déjà. */}
              <p className="po-tag label">
                <span className="po-num" aria-hidden="true">0{index + 1} — </span>{item.tag}
              </p>

              <div className="po-situation">
                <p className="po-item-label">{content.situationLabel}</p>
                <p className="po-situation-text">{item.situation}</p>
              </div>

              <div className="po-connector" aria-hidden="true" />

              <div className="po-outcome">
                <p className="po-item-label">{content.outcomeLabel}</p>
                <p className="po-outcome-text">{item.outcome}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="po-note reveal">
          <p className="label po-note-label">{content.note.label}</p>
          <p className="po-note-text">{content.note.text}</p>
        </div>
      </div>
    </section>
  );
}

/** Les cinq étapes de la méthode, en aperçu. */
export function MethodPreview({ content }: { content: HomeContent['method'] }) {
  return (
    <Section intro={content} id="method-title" className="method-preview scene-texture">
      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-5">
        {content.steps.map((step, index) => (
          <li key={step.name} className="reveal grid content-start gap-2 border-t border-rule pt-4">
            <p className="label">{content.stepLabel} <span className="label-num">{index + 1}</span></p>
            <h3 className="t-h3">{step.name}</h3>
            <p className="t-small text-ink-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <ArrowLink href="/methodology">{content.link}</ArrowLink>
    </Section>
  );
}

/** La preuve : les refus de la société, puis des situations présentées comme typiques. */
export function Proof({ content }: { content: HomeContent['proof'] }) {
  return (
    <Section intro={content} id="proof-title" className="proof scene-texture">
      <Refusals items={content.refusals} />
      <div className="grid gap-6 md:grid-cols-2">
        {content.cases.map((item) => (
          <ExampleBlock key={item.title} label={content.caseLabel} title={item.title} paragraphs={[item.text]} />
        ))}
      </div>
    </Section>
  );
}
