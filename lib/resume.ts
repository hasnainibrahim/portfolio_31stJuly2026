export const profile = {
  name: "Jane M. Doe",
  title: "Accounts Officer",
  location: "Karachi, Pakistan",
  phone: "(+92) 300 1234567",
  email: "jane.doe@email.com",
  linkedin: "linkedin.com/in/janedoe",
  linkedinUrl: "https://linkedin.com/in/janedoe",
  tagline:
    "Detail-oriented finance professional turning messy ledgers into clean, audit-ready books.",
};

export const summary =
  "Detail-oriented Accounts Officer with 5+ years of experience managing accounts payable/receivable, bank reconciliations, and financial reporting for mid-sized organizations. Proven track record of improving invoice processing accuracy, reducing outstanding receivables, and supporting month-end and year-end close activities. Skilled in QuickBooks, SAP, and advanced Excel, with strong attention to detail and a commitment to regulatory compliance.";

export const coreCompetencies = [
  "Accounts Payable & Receivable",
  "Bank & GL Reconciliation",
  "Financial Reporting",
  "Budgeting & Forecasting",
  "Tax Compliance (GST/VAT)",
  "Payroll Processing",
  "QuickBooks / SAP / Tally",
  "Advanced MS Excel",
  "Internal Audit Support",
];

export type ExperienceEntry = {
  title: string;
  dates: string;
  company: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    title: "Accounts Officer",
    dates: "Jan 2022 – Present",
    company: "Horizon Textiles Ltd.",
    location: "Karachi, Pakistan",
    bullets: [
      "Process an average of 200+ vendor invoices monthly, ensuring 100% accuracy in coding and timely three-way matching against purchase orders.",
      "Perform monthly bank and general ledger reconciliations for accounts totaling over PKR 50 million, resolving discrepancies within 48 hours.",
      "Prepare monthly and quarterly financial statements, variance analyses, and management reports for senior finance leadership.",
      "Reduced average receivables collection period from 45 to 30 days through improved follow-up procedures and customer communication.",
      "Assist external auditors during annual audits by preparing schedules, reconciliations, and supporting documentation.",
    ],
  },
  {
    title: "Junior Accounts Officer",
    dates: "Jun 2019 – Dec 2021",
    company: "Crescent Trading Co.",
    location: "Lahore, Pakistan",
    bullets: [
      "Maintained accounts payable and receivable ledgers for a portfolio of 80+ vendors and customers.",
      "Processed weekly payroll for 60 employees, ensuring accurate tax withholdings and statutory deductions.",
      "Supported month-end close by preparing journal entries, accruals, and prepayment schedules.",
      "Filed monthly sales tax and withholding tax returns in compliance with FBR regulations.",
    ],
  },
];

export const education = {
  degree: "B.Com in Accounting & Finance",
  dates: "2015 – 2019",
  school: "University of the Punjab, Lahore",
};

export const certifications = [
  {
    name: "Certified Accounting Technician (CAT)",
    issuer: "Association of Chartered Certified Accountants (ACCA)",
    year: "2020",
  },
  {
    name: "QuickBooks Certified User",
    issuer: "Intuit",
    year: "2021",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Urdu", level: "Native" },
];

export const availability = "Available for immediate joining; references available upon request.";
