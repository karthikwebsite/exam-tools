export interface ExamPreset {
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
  requireNameDate: boolean;
  rules: string[];
}

export const EXAM_PRESETS: ExamPreset[] = [
  {
    slug: "ssc-photo-resizer",
    examName: "SSC (CGL, CHSL, GD, MTS)",
    title: "SSC Photo Resizer 20KB to 50KB Online (3.5cm × 4.5cm)",
    description: "Resize and compress photo for SSC CGL, CHSL, GD, and MTS forms to 20KB–50KB with optional Name & Date strip.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm (350×450 px)",
    minKb: 20,
    maxKb: 50,
    targetKb: 40,
    requireNameDate: true,
    rules: [
      "File size must be strictly between 20KB and 50KB.",
      "Format must be JPEG/JPG.",
      "Light or white background without cap or spectacles."
    ]
  },
  {
    slug: "upsc-photo-resizer",
    examName: "UPSC (CSE, NDA, CDS)",
    title: "UPSC Photo Resizer 20KB to 300KB Online (350×350 to 1000×1000 px)",
    description: "Convert passport photo for UPSC Civil Services, NDA, and CDS OTR registration with exact pixel and KB rules.",
    widthPx: 500,
    heightPx: 500,
    dimensionLabel: "500 × 500 px (Square)",
    minKb: 20,
    maxKb: 300,
    targetKb: 120,
    requireNameDate: true,
    rules: [
      "Resolution must be between 350×350 px and 1000×1000 px.",
      "File size between 20KB and 300KB.",
      "Add Name and Date of Photo if required by the latest UPSC notice."
    ]
  },
  {
    slug: "rrb-railway-photo-resizer",
    examName: "RRB Railway (NTPC, Group D, ALP)",
    title: "RRB Railway Photo Resizer 20KB to 50KB (35mm × 45mm)",
    description: "Free online photo resizer for RRB NTPC, Group D, and ALP recruitment forms.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "35 mm × 45 mm",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    requireNameDate: false,
    rules: [
      "Size must be 20KB to 50KB (up to 70KB for select CEN notices).",
      "Plain white background mandatory."
    ]
  },
  {
    slug: "ibps-po-clerk-photo-resizer",
    examName: "IBPS (PO, Clerk, RRB)",
    title: "IBPS Photo Resizer 20KB to 50KB (200 × 230 Pixels)",
    description: "Resize photograph to exact 200×230 pixels and 20KB–50KB for IBPS PO, Clerk, and RRB exams.",
    widthPx: 200,
    heightPx: 230,
    dimensionLabel: "200 × 230 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    requireNameDate: false,
    rules: [
      "Exact dimensions: 200 × 230 pixels.",
      "File size strictly 20KB to 50KB."
    ]
  },
  {
    slug: "sbi-po-clerk-photo-resizer",
    examName: "SBI (PO, Clerk, SO)",
    title: "SBI Photo Resizer 20KB to 50KB (200 × 230 px)",
    description: "Instant online tool to resize photo for SBI PO and Clerk online application forms.",
    widthPx: 200,
    heightPx: 230,
    dimensionLabel: "200 × 230 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    requireNameDate: false,
    rules: [
      "Preferred dimensions: 200 × 230 pixels.",
      "File size between 20KB and 50KB."
    ]
  },
  {
    slug: "neet-ug-photo-resizer",
    examName: "NTA NEET UG",
    title: "NEET Photo Resizer 10KB to 200KB (Passport Size with Name & Date)",
    description: "Resize NEET UG passport photo to 10KB–200KB with white background and candidate name & date.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 10,
    maxKb: 200,
    targetKb: 80,
    requireNameDate: true,
    rules: [
      "80% face coverage with ears visible on white background.",
      "File size between 10KB and 200KB."
    ]
  },
  {
    slug: "jee-main-photo-resizer",
    examName: "NTA JEE Main",
    title: "JEE Main Photo Resizer 10KB to 200KB Online",
    description: "Compress and resize photograph for NTA JEE Main registration to 10KB–200KB.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 10,
    maxKb: 200,
    targetKb: 75,
    requireNameDate: false,
    rules: [
      "JPG/JPEG format only.",
      "Size between 10KB and 200KB."
    ]
  },
  {
    slug: "pan-card-nsdl-photo-resizer",
    examName: "PAN Card (NSDL / Protean)",
    title: "NSDL PAN Card Photo Resizer (213 × 213 px, Under 50KB)",
    description: "Convert photo to exact 213×213 pixels and under 50KB for NSDL PAN Card online application.",
    widthPx: 213,
    heightPx: 213,
    dimensionLabel: "213 × 213 px (2.5 × 2.5 cm)",
    minKb: 5,
    maxKb: 50,
    targetKb: 30,
    requireNameDate: false,
    rules: [
      "Exact 213 × 213 pixels square.",
      "Maximum file size 50KB in JPEG format."
    ]
  },
  {
    slug: "passport-seva-photo-resizer",
    examName: "Indian Passport Seva",
    title: "Passport Seva Photo Resizer (2×2 Inch / 35×45mm)",
    description: "Resize passport application photo for Passport Seva portal compliance.",
    widthPx: 413,
    heightPx: 531,
    dimensionLabel: "35 mm × 45 mm (413×531 px)",
    minKb: 20,
    maxKb: 300,
    targetKb: 100,
    requireNameDate: false,
    rules: [
      "Plain white background without shadows.",
      "JPEG format."
    ]
  },
  {
    slug: "kpsc-photo-resizer",
    examName: "KPSC (Karnataka PSC)",
    title: "KPSC Photo Resizer Online (Karnataka PSC Exam Specs)",
    description: "Resize photo for KPSC KAS, FDA, SDA, and PDO applications to exact KB limits.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 15,
    maxKb: 50,
    targetKb: 38,
    requireNameDate: false,
    rules: [
      "File size typically 15KB to 50KB.",
      "Clear front-facing passport photo in JPG format."
    ]
  },
  {
    slug: "uppsc-photo-resizer",
    examName: "UPPSC (Uttar Pradesh PSC)",
    title: "UPPSC OTR Photo Resizer 20KB to 50KB (3.5cm × 4.5cm)",
    description: "Format photograph for UPPSC OTR, PCS, and RO/ARO recruitment forms.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 20,
    maxKb: 50,
    targetKb: 38,
    requireNameDate: false,
    rules: [
      "Size between 20KB and 50KB.",
      "JPG/JPEG format only."
    ]
  },
  {
    slug: "bpsc-photo-resizer",
    examName: "BPSC (Bihar PSC)",
    title: "BPSC Photo Resizer Under 25KB (250 × 250 px)",
    description: "Compress photo under 25KB and 250×250 pixels for BPSC TRE and Civil Services.",
    widthPx: 250,
    heightPx: 250,
    dimensionLabel: "250 × 250 pixels",
    minKb: 10,
    maxKb: 25,
    targetKb: 20,
    requireNameDate: false,
    rules: [
      "Strictly under 25KB.",
      "Dimensions 250 × 250 pixels."
    ]
  },
  {
    slug: "resize-photo-to-20kb",
    examName: "20KB Photo Converter",
    title: "Resize Photo to 20KB Online Free (JPG Compressor)",
    description: "Compress any passport photo or image to exact 20KB on mobile without losing clarity.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "350 × 450 px",
    minKb: 15,
    maxKb: 20,
    targetKb: 18,
    requireNameDate: false,
    rules: [
      "Output guaranteed under 20KB.",
      "100% browser-based privacy."
    ]
  },
  {
    slug: "resize-photo-to-50kb",
    examName: "50KB Photo Converter",
    title: "Resize Photo to 50KB Online Free for Govt Forms",
    description: "Reduce image size under 50KB instantly for Indian government job portals.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "350 × 450 px",
    minKb: 20,
    maxKb: 50,
    targetKb: 42,
    requireNameDate: false,
    rules: [
      "Output compressed cleanly under 50KB.",
      "Works offline in mobile browser."
    ]
  },
  {
    slug: "add-name-date-on-photo",
    examName: "Name & Date Photo Maker",
    title: "Add Name and Date on Passport Photo Online Free (SSC / Railway)",
    description: "Write candidate name and date of photo on a white strip at the bottom of your passport photo.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 20,
    maxKb: 50,
    targetKb: 40,
    requireNameDate: true,
    rules: [
      "Adds clean white strip at bottom.",
      "Auto-compresses to 20KB–50KB."
    ]
  }
];