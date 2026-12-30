export interface AgePreset {
  slug: string;
  examName: string;
  title: string;
  description: string;
  defaultCutoff: string;
  minAge: number;
  maxAgeGen: number;
  rules: string[];
}

export const AGE_PRESETS: AgePreset[] = [
  {
    slug: "ssc-age-calculator",
    examName: "SSC (CGL, CHSL, GD, MTS)",
    title: "SSC Age Limit & Eligibility Calculator 2026–2027 (CGL, CHSL, GD, MTS)",
    description: "Calculate your exact age in Years, Months, and Days for SSC CGL, CHSL, GD, and MTS notifications with OBC (+3 yrs) and SC/ST (+5 yrs) relaxation.",
    defaultCutoff: "2027-01-01",
    minAge: 18,
    maxAgeGen: 27,
    rules: [
      "SSC CHSL, GD, and MTS posts generally require 18–25 or 18–27 years (up to 30/32 years for select CGL posts).",
      "Upper age relaxation: OBC +3 years, SC/ST +5 years, PwBD (Unreserved) +10 years.",
      "Always verify the exact crucial cutoff date printed in the official SSC notification."
    ]
  },
  {
    slug: "upsc-cse-age-calculator",
    examName: "UPSC Civil Services (IAS / IPS)",
    title: "UPSC Age Limit & Attempts Calculator (As on 1st August)",
    description: "Check your exact age on August 1st for UPSC Civil Services (IAS/IPS/IFS), NDA, and CDS with category relaxation.",
    defaultCutoff: "2026-08-01",
    minAge: 21,
    maxAgeGen: 32,
    rules: [
      "UPSC CSE calculates age strictly as on 1st August of the examination year.",
      "General/EWS: 21–32 years (6 attempts), OBC: up to 35 years (9 attempts), SC/ST: up to 37 years (unlimited attempts up to age limit).",
      "Date of birth must match your 10th / Matriculation certificate."
    ]
  },
  {
    slug: "ibps-po-clerk-age-calculator",
    examName: "IBPS (PO, Clerk, RRB)",
    title: "IBPS PO & Clerk Age Calculator (20 to 28 / 30 Years)",
    description: "Find your exact age in years, months, and days for IBPS PO, Clerk, and RRB Officer/Assistant forms.",
    defaultCutoff: "2026-08-01",
    minAge: 20,
    maxAgeGen: 28,
    rules: [
      "IBPS Clerk & RRB Office Assistant: 20 to 28 years (General).",
      "IBPS PO & RRB Officer Scale-I: 20 to 30 years (General).",
      "OBC (+3 years) and SC/ST (+5 years) age relaxation applies as per government norms."
    ]
  },
  {
    slug: "sbi-po-clerk-age-calculator",
    examName: "SBI (PO & Clerk)",
    title: "SBI PO & Junior Associate (Clerk) Age Limit Calculator",
    description: "Calculate exact age eligibility for SBI Probationary Officer (21–30 yrs) and SBI Clerk (20–28 yrs) notifications.",
    defaultCutoff: "2026-04-01",
    minAge: 20,
    maxAgeGen: 28,
    rules: [
      "SBI Clerk (Junior Associate): 20 to 28 years (General).",
      "SBI PO: 21 to 30 years (General).",
      "Category relaxation: OBC +3 years, SC/ST +5 years, PwBD +10 to +15 years."
    ]
  },
  {
    slug: "rrb-railway-age-calculator",
    examName: "RRB Railway (NTPC, Group D, ALP)",
    title: "RRB Railway Age Calculator (NTPC, Group D, ALP, Technician)",
    description: "Check exact age in years, months, and days for RRB NTPC, Group D, and ALP recruitment.",
    defaultCutoff: "2027-01-01",
    minAge: 18,
    maxAgeGen: 30,
    rules: [
      "RRB ALP & Technician: 18 to 30 years (General).",
      "RRB NTPC Graduate Posts: 18 to 33 years; Undergraduate Posts: 18 to 30 years.",
      "OBC-NCL (+3 years) and SC/ST (+5 years) relaxation applies."
    ]
  },
  {
    slug: "kpsc-karnataka-age-calculator",
    examName: "KPSC (Karnataka PSC)",
    title: "KPSC Age Limit Calculator (KAS, FDA, SDA, PDO — Karnataka)",
    description: "Calculate exact age eligibility for KPSC Gazetted Probationers (KAS), FDA, SDA, and PDO exams with 2A/2B/3A/3B and SC/ST/Cat-1 relaxation.",
    defaultCutoff: "2026-08-01",
    minAge: 21,
    maxAgeGen: 35,
    rules: [
      "General Merit (GM): 21 to 35 years (18 to 35 years for SDA/Group-C posts).",
      "Category 2A, 2B, 3A, 3B: +3 years relaxation (up to 38 years).",
      "SC, ST, and Category-1: +5 years relaxation (up to 40 years)."
    ]
  },
  {
    slug: "neet-ug-age-calculator",
    examName: "NTA NEET UG",
    title: "NTA NEET UG Minimum Age Eligibility Calculator (As on 31st December)",
    description: "Check whether you complete 17 years of age on or before 31st December for NTA NEET UG medical entrance.",
    defaultCutoff: "2027-12-31",
    minAge: 17,
    maxAgeGen: 99,
    rules: [
      "Candidate must have completed 17 years of age at the time of admission or will complete that age on or before 31st December of the admission year.",
      "There is currently no upper age limit for appearing in NEET UG."
    ]
  },
  {
    slug: "police-constable-si-age-calculator",
    examName: "Police Constable & SI",
    title: "State Police Constable & Sub-Inspector (SI) Age Calculator",
    description: "Calculate exact age in years, months, and days for State Police Constable and PSI recruitment.",
    defaultCutoff: "2026-08-01",
    minAge: 18,
    maxAgeGen: 25,
    rules: [
      "Constable recruitment typically requires 18–25 years (General), while SI requires 21–28 or 21–30 years depending on the state.",
      "OBC (+3 years) and SC/ST (+5 years) relaxation applies."
    ]
  },
  {
    slug: "uppsc-bpsc-age-calculator",
    examName: "UPPSC & BPSC (State PCS)",
    title: "UPPSC & BPSC State PCS Age Calculator (21 to 40 / 37 Years)",
    description: "Check exact age eligibility for UPPSC PCS, RO/ARO, and BPSC Combined Competitive Exams.",
    defaultCutoff: "2026-07-01",
    minAge: 21,
    maxAgeGen: 40,
    rules: [
      "UPPSC PCS calculates age as on 1st July (21 to 40 years for General).",
      "BPSC calculates age as on 1st August (21 to 37 years for General Male, 40 years for Female/OBC)."
    ]
  },
  {
    slug: "exact-age-on-date-calculator",
    examName: "Exact Age on Specific Date",
    title: "Exact Age Calculator by Date of Birth (Years, Months, Days for Forms)",
    description: "Calculate your exact age on any custom notification cutoff date in Years, Months, Days, and Total Days.",
    defaultCutoff: "2027-01-01",
    minAge: 18,
    maxAgeGen: 35,
    rules: [
      "Enter your Date of Birth from your 10th / SSLC / Matriculation certificate.",
      "Select the exact 'Age as on' date mentioned in your application form."
    ]
  },
  {
    slug: "agniveer-army-airforce-age-calculator",
    examName: "Indian Army Agniveer / Airforce",
    title: "Agniveer Age Limit Calculator 2026–2027 (17.5 to 21 Years Eligibility)",
    description: "Check exact age eligibility (17½ to 21 years) for Indian Army Agniveer, Airforce Agniveer Vayu, and Navy SSR/MR.",
    defaultCutoff: "2026-10-01",
    minAge: 17,
    maxAgeGen: 21,
    rules: [
      "Candidate must be between 17½ years and 21 years on the official enrollment cutoff date.",
      "Verify exact born-between date range printed in your rally/intake notification."
    ]
  },
  {
    slug: "mpsc-tnpsc-age-calculator",
    examName: "MPSC & TNPSC State PSC",
    title: "MPSC (Maharashtra) & TNPSC (Tamil Nadu) Age Limit Calculator",
    description: "Calculate exact age in Years, Months, and Days for MPSC Rajyaseva/Combine and TNPSC Group 1, 2, and 4 exams.",
    defaultCutoff: "2026-07-01",
    minAge: 18,
    maxAgeGen: 38,
    rules: [
      "MPSC Open category limit is typically 19–38 years (43 years for Reserved categories).",
      "TNPSC Group 4 general limit is 18–32 years (higher limits apply for reserved/graduate categories)."
    ]
  },
  {
    slug: "ctet-kvs-teaching-age-calculator",
    examName: "KVS, NVS & Teaching Exams",
    title: "KVS, NVS & DSSSB Teacher Recruitment Age Limit Calculator (PRT / TGT / PGT)",
    description: "Check exact age eligibility for Kendriya Vidyalaya (KVS), Navodaya (NVS), and State TET/Teacher recruitment.",
    defaultCutoff: "2026-08-01",
    minAge: 18,
    maxAgeGen: 30,
    rules: [
      "KVS/NVS General upper age limits: PRT 30 yrs, TGT 35 yrs, PGT 40 yrs (plus +10 yrs relaxation for Women candidates in KVS).",
      "CTET itself has no upper age limit."
    ]
  },
  {
    slug: "rbi-nabard-sebi-age-calculator",
    examName: "RBI Grade B, NABARD & SEBI",
    title: "RBI Grade B, Assistant & NABARD Grade A Age Calculator (21 to 30 Years)",
    description: "Verify exact age in years, months, and days for RBI Grade B, RBI Assistant, and NABARD notifications.",
    defaultCutoff: "2026-07-01",
    minAge: 21,
    maxAgeGen: 30,
    rules: [
      "RBI Grade B and NABARD Grade A require age between 21 and 30 years (General).",
      "OBC (+3 yrs) and SC/ST (+5 yrs) relaxation applies."
    ]
  }
];