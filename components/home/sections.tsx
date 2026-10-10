/**
 * sections.tsx — Les sections de l'accueil autour de la scène du parcours :
 * le problème du client, ce qu'il obtient, l'aperçu de la méthode et la
 * preuve (refus et situations typiques).
 */
import type { HomeContent } from '@/content/types';
import { ExampleBlock, Refusals } from '../blocks';
import { ArrowLink } from '../button-link';
import { Section } from '../section';

/** Le problème, en trois phrases types de directeur, puis le point de départ de la société. */
export function Problem({ content }: { content: HomeContent['problem'] }) {
  return (
    <Section intro={content} id="problem-title">
      <ul>
        {content.quotes.map((quote) => (
          <li key={quote} className="t-h3 border-b border-line py-4">{quote}</li>
        ))}
      </ul>
      <p className="max-w-[68ch] text-ink-muted">{content.closing}</p>
    </Section>
  );
}

/** Ce que le client obtient : trois éléments, un titre et une phrase chacun. */
export function Outcomes({ content }: { content: HomeContent['outcomes'] }) {
  return (
    <Section intro={content} id="outcomes-title">
      <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
        {content.items.map((item) => (
          <li key={item.title} className="grid content-start gap-2 border-t border-line-strong pt-4">
            <h3 className="t-h3">{item.title}</h3>
            <p className="text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Les cinq étapes de la méthode, en aperçu. */
export function MethodPreview({ content }: { content: HomeContent['method'] }) {
  return (
    <Section intro={content} id="method-title">
      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-5">
        {content.steps.map((step, index) => (
          <li key={step.name} className="grid content-start gap-2 border-t border-line-strong pt-4">
            <p className="label">{content.stepLabel} {index + 1}</p>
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
    <Section intro={content} id="proof-title">
      <Refusals items={content.refusals} />
      <div className="grid gap-6 md:grid-cols-2">
        {content.cases.map((item) => (
          <ExampleBlock key={item.title} label={content.caseLabel} title={item.title} paragraphs={[item.text]} />
        ))}
      </div>
    </Section>
  );
}
