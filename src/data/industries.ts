export interface Industry {
  name: string;
  problems: string;
  help: string[];
}

export const industries: Industry[] = [
  {
    name: 'Professional services',
    problems: 'Accounting, legal and consulting firms juggle client documents, deadlines and billable time across too many tools.',
    help: ['Client portals and secure document exchange', 'Automated engagement letters and follow-ups', 'Microsoft 365 security for client data'],
  },
  {
    name: 'Travel, hospitality and events',
    problems: 'Bookings, enquiries and supplier messages arrive around the clock and across channels, and seasonal peaks stretch small teams.',
    help: ['AI assistants that answer and triage enquiries', 'Booking and itinerary integrations', 'Reporting across properties and events'],
  },
  {
    name: 'Healthcare and allied health',
    problems: 'Clinics need patient data kept private while staff spend time on admin instead of care.',
    help: ['Intake forms and document processing', 'Device and access controls for patient records', 'Practice software integrations'],
  },
  {
    name: 'Retail and e-commerce',
    problems: 'Stock, orders and customer data sit in separate systems that do not agree with each other.',
    help: ['Inventory and order integrations', 'Customer service automation', 'Cloud hosting that scales for sales periods'],
  },
  {
    name: 'Logistics and field services',
    problems: 'Jobs, drivers and paperwork move faster than the office systems tracking them.',
    help: ['Job scheduling and tracking tools', 'Mobile apps for field staff', 'Automated proof of delivery and invoicing'],
  },
  {
    name: 'Education and not-for-profit',
    problems: 'Tight budgets, volunteer or rotating staff and sensitive personal data in the same place.',
    help: ['Low-cost Microsoft 365 and Google setups', 'Access controls for changing staff', 'Grant and donor reporting automation'],
  },
];
