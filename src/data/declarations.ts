export interface DeclarationPreset {
  slug: string;
  examName: string;
  title: string;
  description: string;
  widthPx: number;
  heightPx: number;
  dimensionLabel: string;
  minKb: number;
  maxKb: number;
  targetKb: number;
  docType: 'declaration' | 'thumb';
  sampleText?: string;
  rules: string[];
}

export const DECLARATION_PRESETS: DeclarationPreset[] = [
  {
    slug: "ibps-handwritten-declaration-resizer",
    examName: "IBPS Handwritten Declaration (PO / Clerk / RRB)",
    title: "IBPS Handwritten Declaration Resizer 800×400 px (50KB to 100KB)",
    description: "Resize and clean your handwritten declaration to exact 800×400 pixels and 50KB–100KB for IBPS PO, Clerk, and RRB online forms.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels (10cm × 5cm)",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "Dimensions must be strictly 800 × 400 pixels (10 cm width × 5 cm height).",
      "File size must be between 50KB and 100KB in JPG/JPEG format.",
      "Write clearly in English with black ink on plain white paper (NOT in ALL CAPITAL letters)."
    ]
  },
  {
    slug: "sbi-handwritten-declaration-resizer",
    examName: "SBI Handwritten Declaration (PO / Clerk)",
    title: "SBI PO & Clerk Handwritten Declaration Resizer (800×400 px, 50KB–100KB)",
    description: "Convert your SBI handwritten declaration photo to exact 800×400 pixels and 50KB–100KB with white paper background cleaner.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels (10cm × 5cm)",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), Date of Birth _______, hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "SBI requires your Date of Birth inside the handwritten declaration text — check the latest notification carefully.",
      "Dimensions: 800 × 400 pixels, file size 50KB to 100KB.",
      "Must be in candidate's own running handwriting in black ink."
    ]
  },
  {
    slug: "ibps-left-thumb-impression-resizer",
    examName: "IBPS Left Thumb Impression (240×240 px)",
    title: "IBPS Left Thumb Impression Resizer 240×240 Pixels (20KB to 50KB)",
    description: "Resize left thumb impression to exact 240×240 pixels and 20KB–50KB for IBPS PO, Clerk, RRB, and SBI forms.",
    widthPx: 240,
    heightPx: 240,
    dimensionLabel: "240 × 240 pixels (3cm × 3cm)",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    docType: "thumb",
    rules: [
      "Dimensions: 240 × 240 pixels (3 cm × 3 cm).",
      "File size strictly between 20KB and 50KB in JPG format.",
      "Use blue or black stamp pad ink on clean white paper without smudging."
    ]
  },
  {
    slug: "sbi-left-thumb-impression-resizer",
    examName: "SBI Left Thumb Impression (20KB–50KB)",
    title: "SBI PO & Clerk Left Thumb Impression Resizer (240×240 px, 20KB–50KB)",
    description: "Format your left thumb impression image for SBI online recruitment portals in seconds.",
    widthPx: 240,
    heightPx: 240,
    dimensionLabel: "240 × 240 pixels (3cm × 3cm)",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    docType: "thumb",
    rules: [
      "Upload left thumb impression only (right thumb allowed only if applicant does not have a left thumb).",
      "File size 20KB to 50KB in JPG/JPEG format."
    ]
  },
  {
    slug: "rbi-assistant-grade-b-declaration-resizer",
    examName: "RBI Assistant & Grade B Declaration",
    title: "RBI Handwritten Declaration & Thumb Impression Resizer (800×400 px)",
    description: "Resize handwritten declaration (50KB–100KB) and left thumb impression (20KB–50KB) for RBI recruitment forms.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "Dimensions: 800 × 400 pixels.",
      "Size between 50KB and 100KB in JPG format."
    ]
  },
  {
    slug: "lic-aao-ado-declaration-resizer",
    examName: "LIC AAO / ADO / Assistant Declaration",
    title: "LIC Handwritten Declaration & Thumb Resizer (800×400 px, 50–100KB)",
    description: "Prepare handwritten declaration and left thumb impression for LIC AAO, ADO, and Assistant online applications.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "Black ink on white paper in English only.",
      "File size 50KB to 100KB."
    ]
  },
  {
    slug: "resize-image-to-800x400-pixels",
    examName: "800×400 Pixel Resizer (50KB–100KB)",
    title: "Resize Image to 800×400 Pixels Online Free (50KB to 100KB)",
    description: "Convert any image to exact 800×400 pixels and 50KB–100KB for banking declarations and online forms.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    rules: [
      "Exact 800 × 400 pixel output.",
      "Compressed cleanly between 50KB and 100KB."
    ]
  },
  {
    slug: "resize-thumb-impression-240x240",
    examName: "240×240 Thumb Impression Resizer",
    title: "Resize Thumb Impression to 240×240 Pixels (20KB to 50KB)",
    description: "Shrink scanned or phone-clicked thumb impression to 240×240 pixels and 20KB–50KB with pure white paper cleaner.",
    widthPx: 240,
    heightPx: 240,
    dimensionLabel: "240 × 240 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    docType: "thumb",
    rules: [
      "Exact 240 × 240 pixels.",
      "Size between 20KB and 50KB in JPG format."
    ]
  },
  {
    slug: "ibps-rrb-handwritten-declaration-resizer",
    examName: "IBPS RRB (Office Assistant & Officer)",
    title: "IBPS RRB Handwritten Declaration & Thumb Resizer (800×400 px)",
    description: "Format handwritten declaration (50KB–100KB) and left thumb impression (20KB–50KB) for IBPS RRB Clerk and PO.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "Dimensions: 800 × 400 pixels, file size 50KB to 100KB in JPG format.",
      "Write in English with black ink on plain white paper."
    ]
  },
  {
    slug: "nabard-sebi-handwritten-declaration-resizer",
    examName: "NABARD & SEBI Grade A Declaration",
    title: "NABARD & SEBI Handwritten Declaration Resizer (800×400 px, 50–100KB)",
    description: "Resize handwritten declaration and left thumb impression to exact NABARD and SEBI portal specs.",
    widthPx: 800,
    heightPx: 400,
    dimensionLabel: "800 × 400 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 75,
    docType: "declaration",
    sampleText: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    rules: [
      "Black ink on white paper in candidate's own running handwriting.",
      "Size strictly between 50KB and 100KB."
    ]
  },
  {
    slug: "ugc-net-neet-thumb-impression-resizer",
    examName: "NTA Left & Right Hand Thumb / Fingers",
    title: "NTA NEET / Exam Thumb & Finger Impression Resizer (10KB–200KB)",
    description: "Clean and resize scanned thumb and finger impressions on white paper for NTA exam forms.",
    widthPx: 300,
    heightPx: 200,
    dimensionLabel: "300 × 200 pixels",
    minKb: 10,
    maxKb: 100,
    targetKb: 45,
    docType: "thumb",
    rules: [
      "Ensure clear ridges without ink smudges.",
      "Clean white background in JPG format."
    ]
  }
];