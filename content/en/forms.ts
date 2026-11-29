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
    remaining: 'characters remaining',
    consent: 'I agree that my data may be used to respond to my request.',
    sending: 'Sending…',
    failure: 'The message could not be sent. Your input has been kept: you can try again, or write to us directly.',
    noScript: 'This form requires JavaScript. Enable it in your browser, or write to us directly.',
    errors: {
      required: 'This field is required.',
      email: 'Enter a complete email address, for example name@company.com.',
      phone: 'Enter the number in international format, for example +212 6 12 34 56 78.',
      tooLong: 'This text exceeds the allowed length.',
      choose: 'Select an answer from the choices provided.',
      consent: 'Your agreement is required to send the request.',
    },
  },
  assessment: {
    progress: 'Assessment progress',
    stages: ['Your situation', 'Your priorities', 'Your request'],
    fields: {
      name: { label: 'Full name' },
      email: { label: 'Work email' },
      phone: { label: 'Phone', hint: 'International format, for example +212 6 12 34 56 78.' },
      company: { label: 'Company' },
      message: { label: 'Your request', hint: 'You can edit this text. Your questionnaire answers will be included with your request.' },
    },
    questions: {
      sector: {
        title: 'What sector does your company operate in?',
        summary: 'Our sector',
        options: {
          agrifood: 'Food and agriculture',
          factory: 'Factory / industrial production',
          iqf: 'IQF (quick freezing)',
          trade: 'Import / export',
          services: 'Trade and services',
        },
      },
      tools: {
        title: 'Where does the data you rely on to run your business live?',
        summary: 'Our tools and data sources',
        options: {
          sheets: 'Excel or Google Sheets',
          crm: 'Customer relationship management (CRM) software',
          erp: 'Enterprise resource planning (ERP) software',
          databases: 'Databases',
          business: 'Industry-specific software',
          unsure: 'We are not sure yet',
        },
      },
      collection: {
        title: 'How do you bring your numbers together today to get the full picture?',
        summary: 'How we bring our data together',
        options: {
          separate: 'We check each tool separately',
          manual: 'We combine the data by hand',
          connected: 'Some of our sources are already connected',
          centralized: 'Our data is centralized and updated automatically',
          unsure: 'We are not sure yet',
        },
      },
      analysis: {
        title: 'What do your numbers help you understand today?',
        summary: 'What our analysis helps us understand',
        options: {
          status: 'The current state of the business',
          variance: 'Differences from targets',
          explanation: 'The causes of those differences',
          forecast: 'What might happen in the coming months',
          rarely: 'We rarely analyze our numbers',
        },
      },
      decisions: {
        title: 'What decisions do your numbers already help you make?',
        summary: 'How we use data to make decisions',
        options: {
          offers: 'Adjust pricing or offers',
          stock: 'Plan inventory or production',
          teams: 'Schedule teams',
          customers: 'Decide which customers to follow up with',
          suppliers: 'Choose or negotiate with suppliers',
          logistics: 'Organize shipments or logistics',
          rarely: 'We rarely use data to make decisions',
        },
      },
      automation: {
        title: 'If your data updated automatically, what would help you?',
        summary: 'What we would want from automatic updates',
        options: {
          time: 'Spend less time copying files',
          errors: 'Avoid data entry errors',
          freshness: 'Get up-to-date figures sooner',
          combine: 'See data from different sources together',
          littleImpact: 'It would make little difference to us',
        },
      },
      interests: {
        title: 'Which areas would you like to work on?',
        summary: 'Areas we are interested in',
        options: {
          foundation: 'Bring our data together and make it more reliable',
          analytics: 'Understand our results better',
          forecast: 'Use historical data to anticipate what comes next',
          language: 'Save time on documents and messages with AI',
          agents: 'Delegate tasks to AI agents',
          vision: 'Speed up visual checks with AI',
        },
      },
      foundation: {
        title: 'What would help you get reliable data that is easy to find?',
        summary: 'Our priority for bringing data together',
        options: {
          scattered: 'Bring scattered data together',
          updates: 'Keep data up to date automatically',
          consistency: 'Resolve differences between tools',
          access: 'Make useful data easier to find',
        },
      },
      analytics: {
        title: 'Which outcomes would you like to be able to explain?',
        summary: 'The outcome we would like to explain',
        options: { sales: 'A drop in sales', margin: 'Differences in margins', delays: 'Recurring delays', retention: 'Customers who stop coming back' },
      },
      forecast: {
        title: 'What would you like to see coming early enough to act?',
        summary: 'What we would like to anticipate',
        options: { demand: 'A rise or fall in demand', shortage: 'A stock shortage', breakdowns: 'A breakdown or delay', churn: 'A customer leaving' },
      },
      language: {
        title: 'What tasks would you like to save time on when working with documents or messages?',
        summary: 'The work we would like to speed up with AI',
        options: { find: 'Find information', summarize: 'Summarize a case file', extract: 'Extract data from invoices', draft: 'Draft a reply' },
      },
      agents: {
        title: 'What tasks would you like to delegate while keeping final approval?',
        summary: 'The task we would like to delegate',
        options: {
          route: 'Sort and route incoming requests',
          update: 'Update a customer record',
          report: 'Prepare and send a report',
          followUp: 'Follow up on open cases',
        },
      },
      vision: {
        title: 'Which visual checks would benefit from being done faster or more often?',
        summary: 'The visual check we would like to improve',
        options: { defects: 'Spot product defects', count: 'Count items', packaging: 'Check packaging compliance', equipment: 'Check equipment condition' },
      },
      outcome: {
        title: 'How would you know the project was helping?',
        summary: 'The outcome that would matter most to us',
        options: {
          time: 'Less time spent on reports',
          errors: 'Fewer errors to fix',
          decisions: 'Decisions made sooner',
          anticipation: 'Fewer surprises in our operations',
        },
      },
    },
    other: { option: 'Other', label: 'Please specify your answer' },
    priorities: {
      title: 'Where would you like to start?',
      hint: 'Pick up to three areas to explore.',
      skip: 'Continue to my request',
    },
    identity: 'Who should we get back to?',
    review: 'Review your request',
    opening: 'Hello, I would like a free assessment to identify how we could make better use of our company data. Here is our situation and what we would like to explore.',
    answersLabel: 'Questionnaire answers',
    chooseSeveral: 'You can select more than one answer.',
    back: 'Back',
    next: 'Next',
    skip: 'Skip this question',
    submit: 'Send my assessment request',
    regenerate: 'Update the draft from my answers',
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
