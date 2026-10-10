/**
 * forms.ts — Textes anglais des formulaires de diagnostic et de contact.
 * Traduction des textes français (phase 5). Aucun ne promet de délai.
 */
import type { FormsContent } from '../types';

/** Dernière ligne des e-mails de confirmation. */
const signature = 'Insight Data & AI';

export const forms: FormsContent = {
  common: {
    optional: 'optional',
    choose: 'Select',
    remaining: 'characters remaining',
    consent: 'I agree that my data may be used to respond to my request.',
    privacyLink: 'Read the privacy policy',
    sending: 'Sending…',
    failure: 'The message could not be sent. Your input has been kept: you can try again, or write to us directly.',
    noScript: 'This form requires JavaScript. Enable it in your browser, or write to us directly.',
    errors: {
      required: 'This field is required.',
      email: 'Enter a complete email address, for example name@company.com.',
      phone: 'Enter the number in international format, for example +212 6 12 34 56 78.',
      tooLong: 'This text exceeds the allowed length.',
      choose: 'Choose an option from the list.',
      chooseOne: 'Select at least one area.',
      consent: 'Your agreement is required to send the request.',
    },
  },
  assessment: {
    progress: 'Form steps',
    steps: ['You', 'Your company', 'Your needs'],
    fields: {
      name: { label: 'Full name' },
      email: { label: 'Work email' },
      phone: { label: 'Phone', hint: 'International format, for example +212 6 12 34 56 78.' },
      company: { label: 'Company' },
      role: { label: 'Job title' },
      sector: { label: 'Area of activity' },
      sectorOther: { label: 'Specify your area' },
      size: { label: 'Company size' },
      tools: { label: 'Tools used' },
      domains: { label: 'Areas of interest' },
      challenges: { label: 'Main challenges' },
    },
    otherSector: 'Other',
    sizes: {
      '1-10': '1 to 10 people',
      '11-50': '11 to 50 people',
      '51-250': '51 to 250 people',
      '250+': 'More than 250 people',
    },
    tools: {
      erp: 'ERP',
      excel: 'Excel',
      databases: 'Databases',
      business: 'Business software',
      bi: 'Business Intelligence',
      other: 'Other',
    },
    back: 'Back',
    next: 'Continue',
    submit: 'Send the request',
    confirmation: {
      title: 'Your request has been received',
      text: 'We will get back to you to agree on next steps.',
    },
    email: {
      subject: 'Your assessment request has been received',
      lines: [
        'Hello,',
        'We have received your request for a free assessment. We will get back to you to agree on next steps.',
        signature,
      ],
    },
  },
  contact: {
    fields: {
      name: { label: 'Name' },
      email: { label: 'Email' },
      message: { label: 'Message' },
    },
    submit: 'Send the message',
    confirmation: 'Your message has been received.',
    email: {
      subject: 'Your message has been received',
      lines: ['Hello,', 'We have received your message.', signature],
    },
  },
};
