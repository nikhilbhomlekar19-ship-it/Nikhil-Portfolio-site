import type { Project, ProjectStatus } from '../types'
import { links, projectLinks } from './links'

/** A project with a configured live demo is shown as "Demo Available"; otherwise "Completed". */
const statusFor = (id: string): ProjectStatus => (links.projects[id]?.demo ? 'Demo Available' : 'Completed')

const DEMO_NOTE =
  'The live demo is a Streamlit app. If it shows a wake-up screen, use its button and give it a minute to start.'

/**
 * Text is limited to what the resume and the supplied materials support.
 * Anything not demonstrated is described as a limitation, never as done.
 */
export const projects: Project[] = [
  {
    id: 'customer-360',
    name: 'Customer 360 & Marketing Attribution Platform',
    summary:
      'A customer analytics platform that combines a public e-commerce sample with synthetic CRM and advertising data to support customer-level analysis, RFM segmentation, marketing attribution and campaign KPI evaluation.',
    question:
      'How can fragmented customer and campaign information be organized into one consistent view for segmentation and marketing performance evaluation?',
    status: statusFor('customer-360'),
    note: 'The CRM and advertising data are synthetic, so campaign figures illustrate the method and are not real business results. No real company deployed this.',
    demoNote: DEMO_NOTE,
    tags: ['SQL', 'dbt', 'RFM segmentation', 'Marketing attribution', 'Data quality', 'Streamlit'],
    highlightsTitle: 'Implementation highlights',
    highlights: [
      'Customer identity resolution using available identifiers and explicit matching rules.',
      'SQL and dbt transformations, with data-quality checks and reconciliation.',
      'RFM customer segmentation, plus first-touch, last-touch, linear and time-decay attribution.',
      'Campaign KPIs including attributed revenue and return on ad spend (ROAS).',
    ],
    featured: true,
    links: projectLinks('customer-360'),
    caseStudy: {
      flowLabel: 'Data flow',
      flow: [
        { label: 'Source data', detail: 'Public e-commerce sample, synthetic CRM and ad data' },
        { label: 'Identity resolution', detail: 'Explicit matching rules on available identifiers' },
        { label: 'SQL and dbt models', detail: 'Transformations, data-quality checks, reconciliation' },
        { label: 'Segmentation and attribution', detail: 'RFM; first-touch, last-touch, linear, time-decay' },
        { label: 'Campaign KPIs', detail: 'Attributed revenue and ROAS' },
        { label: 'Streamlit app', detail: 'Deployed as the live demo' },
      ],
      validation: ['Data-quality checks run as part of the transformation layer.', 'Reconciliation checks on attributed credit.'],
      limitations: [
        'The CRM and advertising data are synthetic, so the KPIs show the method working, not real campaign performance.',
        'Identity resolution is limited to the identifiers present in the sample data.',
      ],
    },
  },
  {
    id: 'fraud-anomaly',
    name: 'Fraud Detection & Transaction Anomaly Analytics',
    summary:
      'An end-to-end transaction analytics project that surfaces unusual transaction patterns for further investigation and exposes the results through an API and a dashboard.',
    question:
      'Which transactions look unusual enough to be reviewed, and how can those signals be made easy for an analyst to access?',
    status: statusFor('fraud-anomaly'),
    note: 'Anomaly scores are investigation signals, not proof of fraud. This is not a production system.',
    demoNote: DEMO_NOTE,
    tags: ['Python', 'Scikit-learn', 'Isolation Forest', 'Local Outlier Factor', 'FastAPI', 'Streamlit'],
    highlightsTitle: 'Implementation highlights',
    highlights: [
      'Transaction data cleaning and feature engineering.',
      'Anomaly scoring with Isolation Forest and Local Outlier Factor.',
      'Input validation, a FastAPI scoring service and a Streamlit dashboard for transaction-level review.',
    ],
    featured: true,
    links: projectLinks('fraud-anomaly'),
    caseStudy: {
      flowLabel: 'Data flow',
      flow: [
        { label: 'Transaction data', detail: 'Cleaning and feature engineering' },
        { label: 'Anomaly scoring', detail: 'Isolation Forest and Local Outlier Factor' },
        { label: 'FastAPI service', detail: 'Scoring endpoint with input validation' },
        { label: 'Streamlit dashboard', detail: 'Transaction-level, investigation-oriented views' },
      ],
      validation: ['Input validation on the scoring service so malformed requests are rejected.'],
      limitations: [
        'A high anomaly score marks a transaction as unusual, not as fraudulent. A person still has to review it.',
        'No production deployment, real-time banking integration or prevented financial loss is claimed.',
      ],
    },
  },
  {
    id: 'enterprise-bi-suite',
    name: 'Enterprise BI Suite: Multi-Region Business Reporting',
    summary:
      'A SQL Server and Power BI business intelligence solution built on AdventureWorks sample data to organize sales information for structured reporting and KPI analysis.',
    question:
      'How can structured source data be modeled, validated and turned into reusable sales KPIs for reporting?',
    status: statusFor('enterprise-bi-suite'),
    label: 'Power BI Project',
    note: 'The Power BI report is not publicly hosted, so there is no live demo. Built on AdventureWorks sample data.',
    tags: ['SQL Server', 'Power BI', 'DAX', 'Data warehouse', 'AdventureWorks'],
    highlightsTitle: 'Implementation highlights',
    highlights: [
      'SQL Server data warehouse with fact and dimension tables, plus sales data transformation and loading.',
      'SQL validation checks for data integrity and sales-fact consistency.',
      'Reusable reporting metrics and Power BI reporting with DAX measures for sales KPI analysis.',
    ],
    featured: false,
    links: projectLinks('enterprise-bi-suite'),
    caseStudy: {
      flowLabel: 'Data flow',
      flow: [
        { label: 'AdventureWorks', detail: 'Sample source data' },
        { label: 'SQL Server warehouse', detail: 'Fact and dimension tables' },
        { label: 'SQL validation', detail: 'Integrity and sales-fact consistency' },
        { label: 'Reusable metrics', detail: 'Shared reporting definitions' },
        { label: 'Power BI report', detail: 'DAX measures and KPI analysis' },
      ],
      validation: ['SQL checks for data integrity.', 'SQL checks for consistency of the sales fact table.'],
      limitations: [
        'The Power BI report is not publicly hosted. Screenshots or documentation can be added once they are safe to share.',
        'This page describes sales reporting only. It does not claim row-level security, cloud refresh, or HR, finance or supply-chain dashboards.',
      ],
    },
  },
]
