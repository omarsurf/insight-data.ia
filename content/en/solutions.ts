/**
 * solutions.ts — Contenu anglais de la page Solutions et des six domaines.
 * Traduction du contenu français (phase 5). Les lignes de liste déjà
 * rédigées en anglais dans la section 03 de SOURCE.md sont reprises telles
 * quelles ; les autres sont traduites. Les phrases de réserve gardent leur
 * niveau de certitude (règle E5).
 */
import type { SolutionsContent } from '../types';

export const solutions: SolutionsContent = {
  intro: {
    label: 'Our solutions',
    title: 'Six needs, six answers',
    paragraphs: ['Each area addresses a specific need. You can start with one, or combine several.'],
  },

  labels: {
    discover: 'Discover',
    example: 'Application example',
    feasibility: 'Feasibility',
    breadcrumb: 'The six areas of the journey',
    previous: 'Previous area',
    next: 'Next area',
  },

  items: [
    {
      id: '01',
      title: 'One shared base instead of scattered files',
      hook: 'Is your data scattered across several files and systems?',
      paragraphs: [
        'We connect your ERP, Excel files and business software, then bring their data together in a shared base, cleaned and historized.',
      ],
      capabilityGroups: [
        {
          label: 'Our solutions',
          items: [
            'ERP & Business Software Integration',
            'Excel File & Database Connection',
            'Data Architecture & Database Design',
            'Data Cleaning & Data Quality Monitoring',
            'Data Pipelines — ETL/ELT',
            'Data Centralization & Historization',
            'Data Warehousing',
            'Cloud, On-Premise & Hybrid Solutions',
            'Access Management & Data Governance',
            'Automated Data Validation',
          ],
        },
      ],
      example: [
        'A company uses several Excel files and an ERP to manage its operations. We study the possibilities of connecting these sources, harmonizing the information and building a common database.',
        'Authorized users can then work with the information from suitable tools, with remote access when the architecture and security requirements allow it.',
      ],
      goal: 'Our goal: to build a reliable, consistent, secure and scalable data foundation.',
    },

    {
      id: '02',
      title: 'Your indicators in a single dashboard',
      hook: 'Do you wait until the end of the month to know your figures?',
      paragraphs: [
        'We turn your data into indicators, dashboards and automated reports: revenue, costs, inventory, yields, losses.',
      ],
      capabilityGroups: [
        {
          label: 'Our solutions',
          items: [
            'Interactive Dashboards',
            'Business Intelligence',
            'KPI Design & Monitoring',
            'Business Performance Analytics',
            'Production & Cost Analytics',
            'Inventory & Supply Chain Analytics',
            'Sales & Financial Reporting',
            'Data Visualization',
            'Automated Reports',
            'Operational Performance Monitoring',
          ],
        },
      ],
      example: [
        'A company wants to regularly monitor its revenue, costs, activity volumes and inventory.',
        'We can design a dashboard that centralizes the key indicators, compare performance across periods and automate report generation.',
        'In a manufacturing company, this can also include monitoring yields, losses, cost per unit produced and productivity.',
      ],
      goal: 'Our goal: to make performance visible and make it easier to steer activities using information that is consistent and updated according to the available sources.',
    },

    {
      id: '03',
      title: 'Know why a result changes',
      hook: 'Do you see variations in performance without understanding what drives them?',
      paragraphs: [
        'Dashboards show what is happening. Statistical analysis helps to understand why: trends, relationships between variables, comparison of periods or groups.',
      ],
      capabilityGroups: [
        {
          label: 'Our solutions',
          items: [
            'Exploratory Data Analysis — EDA',
            'Descriptive Statistics',
            'Inferential Statistics',
            'Statistical Hypothesis Testing',
            'Regression Analysis',
            'Experimental Design',
            'A/B Testing',
            'Causal Inference',
            'Impact Evaluation',
            'Statistical Process Analysis',
          ],
        },
      ],
      example: [
        'A company sees its costs rising or its productivity falling.',
        'We can study how the indicators evolve, compare the relevant periods and groups, and analyze the factors associated with the variations observed.',
        'When the question is whether a specific action is really responsible for an improvement, we study the options for experimentation or causal inference suited to the context.',
        'Particular attention is paid to the distinction between a statistical association and an identifiable causal effect.',
      ],
      goal: 'Our goal: to understand what influences your results, beyond simply reading the indicators.',
    },

    {
      id: '04',
      title: 'Forecast from your historical data',
      hook: 'Do you want to anticipate demand, improve your forecasts or detect certain risks?',
      paragraphs: [
        'When the available data is suited to the problem, we can study and develop statistical and Machine Learning models designed to produce estimates or anticipate certain events.',
      ],
      capabilityGroups: [
        {
          label: 'Our solutions',
          items: [
            'Predictive Modeling',
            'Time Series Forecasting',
            'Regression Models',
            'Classification Models',
            'Anomaly Detection',
            'Clustering & Segmentation',
            'Demand Forecasting',
            'Production Forecasting',
            'Yield Prediction',
            'Predictive Maintenance',
          ],
        },
      ],
      example: [
        'A company wants to plan its inventory better using its sales, order and supply history.',
        'We assess the availability and quality of the historical data, any seasonal effects and other relevant factors before choosing a forecasting method.',
        'Depending on the problem, a simple statistical approach may be sufficient. In other situations, a Machine Learning model may be relevant.',
      ],
      goal: 'Our goal: to develop predictive tools that improve planning and anticipation when the data and operating conditions allow it.',
      feasibility: {
        title: 'A Feasibility-First Approach',
        intro: [
          'We do not assume that every company already has the data needed for modeling.',
          'Before developing a model, we assess in particular:',
        ],
        items: [
          'The availability of the necessary data.',
          'Its quality and representativeness.',
          'The existence of sufficient history for the planned analysis.',
          'The relevance of the available variables.',
          'The performance required for the intended use.',
          'The possibilities for validation on suitable data.',
        ],
        condition:
          'If the data is insufficient, we can study ways to complete it, improve its collection or start with a simpler analytical solution.',
      },
    },

    {
      id: '05',
      title: 'Less re-entry, fewer oversights',
      hook: 'Do your teams spend too much time on repetitive tasks?',
      paragraphs: [
        'We automate file collection, checks, indicator updates, report delivery and alerts by connecting your existing applications.',
      ],
      capabilityGroups: [
        {
          label: 'Our solutions',
          items: [
            'Workflow Automation',
            'ERP & Application Integration',
            'Automated Data Collection',
            'Scheduled Data Processing',
            'Automated Excel & PDF Reporting',
            'Email & Notification Automation',
            'Data Quality Alerts',
            'Approval Workflows',
            'API Integrations',
            'AI Agents & Tool Integration',
          ],
        },
      ],
      example: [
        'A company regularly receives files containing operational information.',
        'A workflow can retrieve the authorized files, check certain fields, feed a database, update the indicators and generate a report.',
        'If information is missing, the system can send a notification to the person responsible.',
        'Depending on the process, rule-based automation may be enough. An AI agent can be considered when the processing requires more interpretation or adaptation.',
      ],
      goal: 'Our goal: to reduce manual interventions and improve traceability.',
    },

    {
      id: '06',
      title: 'AI, when it serves a specific use',
      hook: 'Do you want to inspect parts by image or query your internal documents?',
      paragraphs: [
        'Two uses: computer vision, to count, inspect and detect defects; generative AI, to search and extract information from your documents.',
      ],
      capabilityGroups: [
        {
          title: 'Industrial Computer Vision',
          intro: ['We can study the development of systems able to make use of images and video.'],
          label: 'Our expertise covers',
          items: [
            'Object Detection',
            'Image Classification',
            'Instance & Semantic Segmentation',
            'Object Tracking',
            'Pose Estimation',
            'Visual Anomaly Detection',
            'Image Processing',
            'Industrial Video Analytics',
          ],
          notes: [
            'Possible applications include automatic counting, visual inspection, defect detection and the analysis of certain operations.',
            'When necessary, the project can include defining the capture setup, collecting images, annotating them, preparing datasets, and training and evaluating the model.',
          ],
          condition:
            'Feasibility depends in particular on the capture conditions, the representativeness of the images, the nature of the phenomenon to detect and the performance required.',
        },
        {
          title: 'Generative AI & Enterprise Knowledge Systems',
          intro: ['We also develop applications that make use of a company’s documents, knowledge and internal information.'],
          label: 'Our solutions can include',
          items: [
            'Enterprise AI Assistants',
            'Retrieval-Augmented Generation — RAG',
            'Intelligent Document Search',
            'Enterprise Knowledge Bases',
            'Document Information Extraction',
            'Natural Language Data Querying',
            'AI-Powered Reporting',
            'Custom LLM Applications',
            'LLM Fine-Tuning when necessary',
            'AI Evaluation & Monitoring',
          ],
        },
      ],
      example: [
        'A company wants to make it easier to find information in its internal procedures, technical documents or reports.',
        'We can study the creation of a document assistant that searches authorized sources and provides answers grounded in the available documents.',
        'Source reliability, confidentiality, access management and answer evaluation are part of the design.',
      ],
      goal: 'Our goal: to develop artificial intelligence applications that address specific professional uses and whose relevance can be evaluated.',
    },
  ],
};
