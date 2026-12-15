export interface EducationEntry {
  degree: string;
  institution: string;
  badge: string;
  note?: string;
}

export interface WorkHistoryEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  mode: string;
  current?: boolean;
}

export const PRACTICE_METRICS = [
  { value: "500", suffix: "+", label: "Patients supported" },
  { value: "8", suffix: "+", label: "States served" },
  { value: "10", suffix: "+", label: "Years in nursing" },
] as const;

export const CLINICIAN_CREDENTIALS = [
  "DNP",
  "PMHNP-BC",
  "FNP",
  "MSN",
  "BSN",
  "ADN",
  "NM State University",
  "Texas Tech University",
  "Purdue Global University",
  "Lone Star College",
] as const;

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    degree: "Doctorate in Nursing Practice (DNP)",
    institution: "New Mexico State University",
    badge: "DNP",
  },
  {
    degree: "Certificate in Psychiatric Mental Health Nurse Practitioner",
    institution: "New Mexico State University",
    badge: "PMHNP-BC",
  },
  {
    degree: "Master of Science in Nursing — Family Nurse Practitioner",
    institution: "Purdue Global University",
    badge: "MSN · FNP",
  },
  {
    degree: "Bachelor of Science in Nursing",
    institution: "Texas Tech University",
    badge: "BSN",
  },
  {
    degree: "Associate Degree in Nursing",
    institution: "Lone Star College",
    badge: "ADN",
  },
];

export const WORK_HISTORY: WorkHistoryEntry[] = [
  {
    role: "Founder & Psychiatric Mental Health NP",
    organization: "Shining Stars Healthcare Services",
    location: "Texas",
    period: "2021 – Present",
    mode: "In-Person & Telehealth",
    current: true,
  },
  {
    role: "Psychiatric Mental Health NP",
    organization: "Krossroads Addiction Treatment",
    location: "New Mexico",
    period: "2024 – Present",
    mode: "Onsite / Telehealth",
    current: true,
  },
  {
    role: "Psychiatric Mental Health NP",
    organization: "Receptive",
    location: "NY, NM, TX, MA, CA, WA, CO, CT",
    period: "2023 – Present",
    mode: "Telehealth",
    current: true,
  },
  {
    role: "Psychiatric Mental Health NP",
    organization: "New Mexico State Behavioral Health Institute",
    location: "New Mexico",
    period: "2023 – 2024",
    mode: "Onsite",
  },
  {
    role: "Psychiatric Mental Health NP",
    organization: "Cerebral",
    location: "NY, NM, TX",
    period: "2022 – 2023",
    mode: "Telehealth",
  },
  {
    role: "Registered Nurse",
    organization: "Avenue 360 Health & Wellness Clinic",
    location: "Houston, TX",
    period: "2021",
    mode: "In-Person",
  },
  {
    role: "Registered Nurse / Psychiatric Care",
    organization: "Neuropsychiatric Hospital",
    location: "Houston, TX",
    period: "2020 – 2021",
    mode: "PRN",
  },
  {
    role: "Registered Nurse",
    organization: "Liberty County Jail",
    location: "Liberty, TX",
    period: "2019 – 2020",
    mode: "In-Person",
  },
];
