export interface CgpaPreset {
  slug: string;
  name: string;
  title: string;
  description: string;
  formulaMode: 'cbse' | 'vtu' | 'ten' | 'mumbai' | 'marks';
  defaultValue: number;
  formulaText: string;
  rules: string[];
}

export const CGPA_PRESETS: CgpaPreset[] = [
  {
    slug: "cgpa-to-percentage-calculator",
    name: "CGPA to Percentage Calculator (All Boards)",
    title: "CGPA to Percentage Calculator Online Free (10-Point & CBSE / VTU)",
    description: "Convert 10-point CGPA or SGPA into exact percentage up to 2 decimal places for SSC, UPSC, IBPS, and KPSC application forms.",
    formulaMode: "cbse",
    defaultValue: 8.4,
    formulaText: "CBSE Formula: CGPA × 9.5 | Standard 10-Point: CGPA × 10 | VTU: (CGPA - 0.75) × 10",
    rules: [
      "Always check the back of your marks card or university circular for your board's official conversion formula.",
      "Recruitment portals like SSC, IBPS, and UPSC require percentage rounded to 2 decimal places.",
      "If your university does not prescribe a formula, AICTE/UGC norms generally use (CGPA - 0.5) × 10 or CGPA × 10."
    ]
  },
  {
    slug: "cbse-cgpa-to-percentage",
    name: "CBSE Class 10 & 12 CGPA to Percentage",
    title: "CBSE CGPA to Percentage Calculator (Multiply by 9.5 Official Formula)",
    description: "Convert CBSE 10th and 12th CGPA to exact percentage using CBSE's official × 9.5 conversion multiplier.",
    formulaMode: "cbse",
    defaultValue: 8.8,
    formulaText: "Official CBSE Formula: Percentage = CGPA × 9.5",
    rules: [
      "CBSE calculates indicative overall percentage by multiplying CGPA by 9.5.",
      "For subject-wise percentage, multiply the individual Subject Grade Point (GP) by 9.5."
    ]
  },
  {
    slug: "vtu-cgpa-to-percentage-karnataka",
    name: "VTU CGPA to Percentage (Karnataka)",
    title: "VTU CGPA & SGPA to Percentage Calculator ((CGPA - 0.75) × 10)",
    description: "Calculate exact VTU engineering percentage for KPSC, KPCL, BESCOM, and GATE/PSU forms using VTU's official conversion formula.",
    formulaMode: "vtu",
    defaultValue: 7.85,
    formulaText: "VTU Official Formula (CBCS): Percentage = (CGPA - 0.75) × 10",
    rules: [
      "Under Visvesvaraya Technological University (VTU) CBCS regulations, Percentage = (CGPA - 0.75) × 10.",
      "First Class with Distinction (FCD) requires CGPA ≥ 7.75 (70% and above)."
    ]
  },
  {
    slug: "sgpa-to-percentage-calculator",
    name: "SGPA to Percentage Calculator (University)",
    title: "SGPA to Percentage Calculator Online Free (All Indian Universities)",
    description: "Convert semester SGPA into exact percentage for Indian university degree forms and job portals.",
    formulaMode: "ten",
    defaultValue: 8.2,
    formulaText: "Standard 10-Point Scale: Percentage = SGPA × 10 (or select VTU / CBSE mode)",
    rules: [
      "Enter your semester SGPA out of 10.",
      "Switch formula dropdown if your university deducts 0.75 or 0.50."
    ]
  },
  {
    slug: "10-point-cgpa-to-percentage",
    name: "10-Point CGPA to Percentage (× 10)",
    title: "10-Point CGPA to Percentage Calculator (Direct × 10 Formula)",
    description: "Convert 10-scale CGPA to percentage directly using the × 10 multiplier used by Anna University, JNTU, and autonomous colleges.",
    formulaMode: "ten",
    defaultValue: 8.5,
    formulaText: "Direct 10-Point Formula: Percentage = CGPA × 10",
    rules: [
      "Used by Anna University, JNTU, and many autonomous engineering/degree colleges.",
      "8.5 CGPA equals 85.00%."
    ]
  },
  {
    slug: "mumbai-university-cgpa-to-percentage",
    name: "Mumbai University CGPA to Percentage",
    title: "Mumbai University CGPA to Percentage Calculator (7.1 × CGPA + 11)",
    description: "Convert Mumbai University 10-point CGPA to exact percentage using MU's official (7.1 × CGPA) + 11 circular formula.",
    formulaMode: "mumbai",
    defaultValue: 7.5,
    formulaText: "Mumbai University Formula: Percentage = (7.1 × CGPA) + 11",
    rules: [
      "Based on Mumbai University's official circular for 10-point grading system.",
      "Outputs exact percentage up to 2 decimal places."
    ]
  },
  {
    slug: "marks-to-percentage-calculator",
    name: "Marks to Percentage Calculator (500 / 600)",
    title: "Exam Marks to Percentage Calculator Online Free (SSLC / PUC / Degree)",
    description: "Calculate exact percentage from Marks Obtained and Total Maximum Marks (out of 500, 600, 625, or custom total) for online application forms.",
    formulaMode: "marks",
    defaultValue: 486,
    formulaText: "Percentage = (Marks Obtained ÷ Total Maximum Marks) × 100",
    rules: [
      "Useful for Karnataka SSLC (out of 625), 2nd PUC (out of 600), and CBSE/State Board marksheets.",
      "Gives exact 2-decimal output required by SSC, IBPS, and KPSC portals."
    ]
  },
  {
    slug: "ssc-ibps-percentage-calculator",
    name: "SSC & IBPS Form Percentage Calculator",
    title: "SSC, UPSC & IBPS Application Form Percentage Calculator",
    description: "Avoid form rejection by calculating exact 2-decimal percentage from CGPA or total marks for SSC CGL, CHSL, and IBPS forms.",
    formulaMode: "cbse",
    defaultValue: 8.0,
    formulaText: "Supports CGPA (× 9.5 / × 10 / VTU) and Total Marks Conversion",
    rules: [
      "SSC and IBPS portals do not round off percentages — enter exact 2 decimal digits (e.g., 76.45%).",
      "Keep your conversion formula certificate handy during Document Verification."
    ]
  },
  {
    slug: "anna-university-cgpa-to-percentage",
    name: "Anna University CGPA to Percentage",
    title: "Anna University CGPA to Percentage Calculator (Multiply by 10)",
    description: "Convert Anna University 10-point CGPA and GPA into exact percentage up to 2 decimal places for GATE, TANCET, and PSU forms.",
    formulaMode: "ten",
    defaultValue: 8.35,
    formulaText: "Anna University Formula: Percentage = CGPA × 10",
    rules: [
      "Anna University prescribes multiplying CGPA by 10 to obtain equivalent percentage.",
      "First Class with Distinction requires CGPA ≥ 8.50."
    ]
  },
  {
    slug: "jntu-cgpa-to-percentage",
    name: "JNTU Hyderabad & Kakinada CGPA to %",
    title: "JNTU CGPA to Percentage Calculator Online Free ((CGPA - 0.5) / × 10)",
    description: "Convert JNTUH and JNTUK engineering CGPA to exact percentage for TSPSC, APPSC, SSC, and IBPS application forms.",
    formulaMode: "ten",
    defaultValue: 8.1,
    formulaText: "Standard 10-Point Scale: Percentage = CGPA × 10 (check regulation circular)",
    rules: [
      "Under R18/R22 regulations, check your consolidated marks memo for the exact conversion multiplier.",
      "Outputs exact 2-decimal percentage."
    ]
  },
  {
    slug: "karnataka-sslc-puc-percentage-calculator",
    name: "Karnataka SSLC (625) & 2nd PUC (600) %",
    title: "Karnataka SSLC (Out of 625) & 2nd PUC (Out of 600) Percentage Calculator",
    description: "Calculate exact SSLC and 2nd PUC percentage for KPSC, KEA KCET, and SSP Scholarship forms.",
    formulaMode: "marks",
    defaultValue: 540,
    formulaText: "Percentage = (Marks Obtained ÷ 625 or 600) × 100",
    rules: [
      "Karnataka SSLC total maximum marks = 625; 2nd PUC total maximum marks = 600.",
      "Enter exact 2 decimal places on KPSC and KEA portals."
    ]
  },
  {
    slug: "ugc-aicte-cgpa-to-percentage",
    name: "UGC & AICTE General CGPA to Percentage",
    title: "UGC & AICTE CGPA to Percentage Calculator for Govt Job Forms",
    description: "Convert university CGPA into percentage when your college marks card does not specify a custom formula.",
    formulaMode: "cbse",
    defaultValue: 8.25,
    formulaText: "Supports × 9.5 (CBSE), × 10 (AICTE/10-Point), and VTU formulas",
    rules: [
      "Always prioritize your own university's conversion certificate during Document Verification.",
      "Switch between formulas anytime using the dropdown above."
    ]
  }
];