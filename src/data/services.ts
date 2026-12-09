export interface Service {
  slug: string;
  name: string;
  short: string; // one line for cards and menus
  headline: string;
  intro: string;
  outcomes: { title: string; body: string }[];
  included: { title: string; body: string }[];
  deliverables: string[];
  stack: string[];
  engagement: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'ai-automation',
    name: 'AI automation and agents',
    short: 'Workflows and AI agents that take repeat work off your team.',
    headline: 'Put the repetitive work on autopilot, and keep a person in charge of it.',
    intro:
      'We find the processes that eat your team’s week, such as data entry, document handling, follow-ups and reporting, and automate them with workflow tools and AI agents. Every automation has clear rules, a human approval step where it matters, and a log of what it did.',
    outcomes: [
      { title: 'Hours back each week', body: 'We measure the time a process takes before and after, and report the difference.' },
      { title: 'Fewer handling errors', body: 'Structured extraction and validation replace copy and paste between systems.' },
      { title: 'Control stays with you', body: 'Approvals, audit logs and an off switch are built in from day one.' },
    ],
    included: [
      { title: 'Process discovery', body: 'We map how the work is done today and rank what is worth automating by effort and return.' },
      { title: 'Workflow automation', body: 'Integrations between your CRM, accounting, email and shared drives, built on tools you can maintain.' },
      { title: 'AI agents', body: 'Assistants that read documents, draft replies, triage requests and update records, with guardrails.' },
      { title: 'Document processing', body: 'Invoices, forms and contracts turned into structured data your systems can use.' },
      { title: 'Knowledge assistants', body: 'Internal search and Q&A over your policies, procedures and past work.' },
      { title: 'Monitoring and tuning', body: 'Accuracy checks, cost tracking and monthly improvements once an automation is live.' },
    ],
    deliverables: ['Automation opportunity report', 'Working automations in your accounts', 'Runbook and handover session', 'Monthly accuracy and usage report'],
    stack: ['OpenAI and Anthropic models', 'LangGraph', 'n8n', 'Make', 'Microsoft Power Automate', 'Python', 'Supabase'],
    engagement: [
      { label: 'Starts with', value: 'A two-week automation assessment' },
      { label: 'Typical pilot', value: '3 to 4 weeks, fixed price' },
      { label: 'After launch', value: 'Optional monthly support and tuning' },
    ],
    faqs: [
      { q: 'Will our data be used to train AI models?', a: 'No. We use providers and settings that do not train on your data, and we document where each piece of data goes before anything is built.' },
      { q: 'What if the AI gets something wrong?', a: 'Anything with consequences, such as sending an email or changing a record, goes through an approval step or a validation rule. Every action is logged so it can be reviewed.' },
      { q: 'Do we need to change our software?', a: 'Usually not. We build around the tools you already use and only suggest a change when it removes real cost or risk.' },
    ],
  },
  {
    slug: 'software-development',
    name: 'Custom software and web apps',
    short: 'Web apps, portals and internal tools built around how you work.',
    headline: 'Software built around how your business actually works.',
    intro:
      'When off-the-shelf products force your team into workarounds, we design and build the software you need instead: client portals, internal tools, dashboards and web or mobile apps. You see working software every two weeks, and you own the code.',
    outcomes: [
      { title: 'One system, not six spreadsheets', body: 'Data lives in one place, with the right access for each person.' },
      { title: 'Predictable delivery', body: 'Fixed-scope phases, demos every two weeks and no surprise invoices.' },
      { title: 'Code you own', body: 'Your repository, your cloud account and full documentation from the first commit.' },
    ],
    included: [
      { title: 'Discovery and design', body: 'Workshops, user flows and clickable prototypes before any build begins.' },
      { title: 'Web applications', body: 'Customer portals, booking systems, marketplaces and dashboards.' },
      { title: 'Internal tools', body: 'Admin panels and operational tools that replace manual workarounds.' },
      { title: 'Integrations and APIs', body: 'Connections to payment, accounting, CRM and logistics platforms.' },
      { title: 'Mobile apps', body: 'Cross-platform apps for iOS and Android when your users need them.' },
      { title: 'Support and hosting', body: 'Monitoring, security updates and improvements after launch.' },
    ],
    deliverables: ['Product brief and prototype', 'Source code in your repository', 'Technical documentation', 'Launch plan and training'],
    stack: ['TypeScript', 'React', 'Next.js', 'Astro', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'React Native'],
    engagement: [
      { label: 'Starts with', value: 'A one-week scoping workshop' },
      { label: 'Typical first release', value: '6 to 12 weeks, in fixed-price phases' },
      { label: 'After launch', value: 'Monthly support and feature work' },
    ],
    faqs: [
      { q: 'Who owns the code?', a: 'You do. It lives in your repository from the first day, and you can take it to another team at any point.' },
      { q: 'How do you price software projects?', a: 'We scope the work into phases and give a fixed price for each one. If the scope changes, we agree the change in writing before any extra cost.' },
      { q: 'Can you take over an existing system?', a: 'Yes. We start with a code and infrastructure review, then give you a written assessment and a plan.' },
    ],
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud and DevOps',
    short: 'Cloud migration, infrastructure and deployment pipelines.',
    headline: 'Cloud infrastructure that is reliable, documented and costs what it should.',
    intro:
      'We plan and run moves to Microsoft 365, Azure, AWS and Google Cloud, then keep the environment healthy. That means infrastructure as code, automated deployments, tested backups and a monthly review of what you are paying for.',
    outcomes: [
      { title: 'Lower, predictable spend', body: 'Right-sized resources and unused licences removed, reviewed every month.' },
      { title: 'Backups you can trust', body: 'Restores are tested on a schedule, and the results are in your report.' },
      { title: 'Faster, safer releases', body: 'Automated pipelines replace manual deployments.' },
    ],
    included: [
      { title: 'Migration planning', body: 'An inventory of what you run, a target design and a cut-over plan around your trading hours.' },
      { title: 'Microsoft 365 and Google Workspace', body: 'Email, identity, devices and file storage set up properly.' },
      { title: 'Infrastructure as code', body: 'Environments defined in Terraform or Bicep, so they can be rebuilt and reviewed.' },
      { title: 'CI/CD pipelines', body: 'Automated testing and deployment for your applications.' },
      { title: 'Backup and disaster recovery', body: 'Backups, documented recovery steps and scheduled restore tests.' },
      { title: 'Cost management', body: 'Monthly spend review with specific savings actions.' },
    ],
    deliverables: ['Current-state assessment', 'Target architecture and migration plan', 'Infrastructure code and runbooks', 'Monthly cost and health report'],
    stack: ['Microsoft Azure', 'AWS', 'Google Cloud', 'Microsoft 365', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions'],
    engagement: [
      { label: 'Starts with', value: 'A cloud cost and risk review' },
      { label: 'Typical migration', value: '4 to 10 weeks, depending on size' },
      { label: 'After migration', value: 'Managed cloud on a monthly agreement' },
    ],
    faqs: [
      { q: 'Will there be downtime during a migration?', a: 'We plan cut-overs outside your trading hours and rehearse them first. Where a short outage is unavoidable, you approve the time in advance.' },
      { q: 'Which cloud should we use?', a: 'The one that fits your software, skills and budget. We give you a written comparison rather than a default answer.' },
      { q: 'Can you work in our existing cloud account?', a: 'Yes. We work in accounts you own, with access you can review and revoke at any time.' },
    ],
  },
  {
    slug: 'cybersecurity-managed-it',
    name: 'Cybersecurity and managed IT',
    short: 'Day-to-day IT support and security measured against the Essential Eight.',
    headline: 'One team for day-to-day IT and the security behind it.',
    intro:
      'We look after your staff, devices and accounts, and close the security gaps attackers use first. Security work is measured against the Australian Signals Directorate’s Essential Eight, so you can see where you stand and what has improved.',
    outcomes: [
      { title: 'A named engineer', body: 'One person who knows your setup and answers for it.' },
      { title: 'Measurable security', body: 'An Essential Eight maturity assessment, then a plan to raise it.' },
      { title: 'No lock-in', body: 'Monthly agreements with 30 days’ notice, and your documentation is always yours.' },
    ],
    included: [
      { title: 'Helpdesk', body: 'Support by phone, email and chat, answered by engineers.' },
      { title: 'Device management', body: 'Laptops and phones enrolled, encrypted, patched and tracked.' },
      { title: 'Identity and access', body: 'Multi-factor sign-in, least-privilege access and same-day off-boarding.' },
      { title: 'Essential Eight uplift', body: 'Assessment, prioritised plan and implementation of each control.' },
      { title: 'Email and phishing protection', body: 'Filtering, domain protection and short staff training.' },
      { title: 'Incident response', body: 'A written incident plan, rehearsed with your team.' },
    ],
    deliverables: ['Security gap assessment', 'Essential Eight maturity score', 'Prioritised remediation plan', 'Monthly service and security report'],
    stack: ['Microsoft Intune', 'Microsoft Defender', 'Entra ID', 'Google Workspace', 'Bitwarden', 'Huntress'],
    engagement: [
      { label: 'Starts with', value: 'A security gap assessment' },
      { label: 'Ongoing', value: 'A monthly fee per user' },
      { label: 'Notice period', value: '30 days, no long contracts' },
    ],
    faqs: [
      { q: 'What is the Essential Eight?', a: 'A set of eight mitigation strategies published by the Australian Signals Directorate. It is a practical baseline for protecting businesses against common attacks, and we use it to measure progress.' },
      { q: 'Can you work alongside our internal IT person?', a: 'Yes. We agree in writing who handles what, and many clients use us for security and projects while their own staff handle day-to-day support.' },
      { q: 'Do you support teams outside Australia?', a: 'Yes. We support distributed teams across time zones and agree support hours that suit where your people work.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
