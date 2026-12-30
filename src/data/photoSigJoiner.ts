export interface JoinerPreset {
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
  rules: string[];
}

export const JOINER_PRESETS: JoinerPreset[] = [
  {
    slug: "photo-and-signature-joiner-online",
    examName: "Photo & Signature Joiner (20KB–50KB)",
    title: "Merge Photo and Signature in One Image Online Free (20KB to 50KB)",
    description: "Combine your passport photo on top and signature below into a single JPG file (200×300 px, 20KB–50KB) for UPPSC, BPSC, and State Police forms.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "200 × 300 pixels (Photo Top + Signature Bottom)",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    rules: [
      "Passport photograph appears in the top 75% and signature in the bottom 25% of a single JPG.",
      "Includes automatic White Paper Cleaner to remove camera shadows behind your signature.",
      "100% browser-based privacy — zero server uploads."
    ]
  },
  {
    slug: "uppsc-photo-signature-joiner",
    examName: "UPPSC (Uttar Pradesh PSC)",
    title: "UPPSC Combined Photo & Signature Maker Online (3.5cm × 6.0cm, 20–50KB)",
    description: "Join passport photo and signature into one single JPG (3.5cm × 6.0cm / 200×300 px, under 50KB) for UPPSC OTR, PCS, and RO/ARO forms.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "3.5 cm × 6.0 cm (200 × 300 px)",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    rules: [
      "UPPSC OTR requires photo and signature pasted on a single sheet (3.5 cm width × 6.0 cm height).",
      "File size must be strictly under 50KB in JPG/JPEG format."
    ]
  },
  {
    slug: "bpsc-photo-signature-joiner",
    examName: "BPSC (Bihar PSC)",
    title: "BPSC Photo & Signature Joiner Online Free (20KB to 50KB)",
    description: "Combine passport photograph and Hindi/English signature into a single JPG for BPSC TRE and Combined Competitive Exam forms.",
    widthPx: 220,
    heightPx: 320,
    dimensionLabel: "220 × 320 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 36,
    rules: [
      "Ensure both face and signature are clearly legible without overlap.",
      "Keep final JPG file size between 20KB and 50KB."
    ]
  },
  {
    slug: "rajasthan-police-sso-photo-signature-joiner",
    examName: "Rajasthan Police & State Forms",
    title: "Rajasthan Police & State Exam Photo + Signature Joiner (20KB–50KB)",
    description: "Merge photo and signature vertically into one JPG file for state recruitment portals requiring combined uploads.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "200 × 300 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    rules: [
      "Sign on plain white paper with black ink before uploading.",
      "Output compressed cleanly between 20KB and 50KB."
    ]
  },
  {
    slug: "hssc-haryana-photo-signature-joiner",
    examName: "HSSC Haryana & State CET",
    title: "HSSC Haryana Photo & Signature Merger Online (20KB to 50KB)",
    description: "Combine passport photo and scanned signature into one image for HSSC CET and Haryana recruitment forms.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "200 × 300 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 36,
    rules: [
      "Standard JPG/JPEG output under 50KB.",
      "Processed 100% locally on your phone."
    ]
  },
  {
    slug: "up-police-tet-photo-signature-joiner",
    examName: "State Police & TET Combined Photo-Sign",
    title: "Police Constable, SI & TET Photo + Signature Joiner (20KB–50KB)",
    description: "Join passport photo and signature into a single JPG file for State Police Constable, Sub-Inspector, and TET applications.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "200 × 300 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    rules: [
      "Photo on top, signature directly below on a clean white strip.",
      "Size strictly between 20KB and 50KB."
    ]
  },
  {
    slug: "merge-photo-signature-under-50kb",
    examName: "Merge Photo & Signature Under 50KB",
    title: "Join Photo and Signature Under 50KB Online Free (Single JPG)",
    description: "Combine two images (passport photo + signature) vertically into one JPG under 50KB in seconds.",
    widthPx: 200,
    heightPx: 300,
    dimensionLabel: "200 × 300 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 42,
    rules: [
      "Output guaranteed strictly under 50KB.",
      "Automatic white paper cleaner for signature."
    ]
  },
  {
    slug: "merge-photo-signature-under-100kb",
    examName: "Merge Photo & Signature Under 100KB",
    title: "Combine Photo and Signature Under 100KB Online (High Clarity JPG)",
    description: "Merge passport photo and signature into one crisp high-resolution JPG under 100KB.",
    widthPx: 300,
    heightPx: 450,
    dimensionLabel: "300 × 450 pixels",
    minKb: 30,
    maxKb: 100,
    targetKb: 75,
    rules: [
      "Higher 300×450 px resolution for portals allowing up to 100KB.",
      "Zero watermarks and zero server uploads."
    ]
  }
];