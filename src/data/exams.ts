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
  },
  {
    slug: "cuet-ug-pg-photo-resizer",
    examName: "NTA CUET (UG & PG)",
    title: "CUET Photo Resizer 10KB to 200KB Online (3.5cm × 4.5cm)",
    description: "Resize and format passport photograph for NTA CUET UG and PG registration to exact 3.5cm × 4.5cm and 10KB–200KB.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm (350×450 px)",
    minKb: 10,
    maxKb: 200,
    targetKb: 65,
    requireNameDate: false,
    rules: [
      "Photograph must be 80% face coverage without mask against a white background.",
      "File size strictly between 10KB and 200KB in JPG/JPEG format."
    ]
  },
  {
    slug: "gate-jam-photo-resizer",
    examName: "GATE & IIT JAM",
    title: "GATE Photo Resizer 5KB to 200KB Online (240×320 to 480×640 px)",
    description: "Convert passport photo to exact 480×640 pixels and 5KB–200KB for GATE and IIT JAM GOAPS portal.",
    widthPx: 480,
    heightPx: 640,
    dimensionLabel: "480 × 640 px (3:4 Aspect Ratio)",
    minKb: 5,
    maxKb: 200,
    targetKb: 80,
    requireNameDate: false,
    rules: [
      "Aspect ratio must be 3:4 (minimum 240×320 px, maximum 480×640 px).",
      "Plain white background with 60–70% face area."
    ]
  },
  {
    slug: "agniveer-army-airforce-photo-resizer",
    examName: "Indian Army Agniveer / Airforce",
    title: "Agniveer Photo Resizer 10KB to 20KB & 20KB to 50KB Online",
    description: "Resize passport photo for Join Indian Army Agniveer, Airforce Agniveer Vayu, and Navy recruitment forms.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm",
    minKb: 10,
    maxKb: 50,
    targetKb: 28,
    requireNameDate: true,
    rules: [
      "Check whether your rally notification asks for 10KB–20KB or 20KB–50KB.",
      "Airforce Agniveer requires candidate Name and Date of Photo printed clearly at the bottom."
    ]
  },
  {
    slug: "kea-kcet-pgcet-photo-resizer",
    examName: "KEA Karnataka (KCET / PGCET)",
    title: "KEA KCET & PGCET Photo Resizer 5KB to 40KB Online (Karnataka)",
    description: "Resize candidate photo under 40KB for KEA KCET, PGCET, and Karnataka NEET counselling registration.",
    widthPx: 200,
    heightPx: 230,
    dimensionLabel: "200 × 230 pixels",
    minKb: 5,
    maxKb: 40,
    targetKb: 28,
    requireNameDate: false,
    rules: [
      "File size must be strictly between 5KB and 40KB in JPG format.",
      "Clear front-facing passport photo against a light background."
    ]
  },
  {
    slug: "mpsc-maharashtra-photo-resizer",
    examName: "MPSC (Maharashtra PSC)",
    title: "MPSC Photo Resizer 20KB to 50KB Online (200 × 230 Pixels)",
    description: "Format passport photo for MPSC Rajyaseva, Combine Group B/C, and Technical recruitment portals.",
    widthPx: 200,
    heightPx: 230,
    dimensionLabel: "200 × 230 pixels",
    minKb: 20,
    maxKb: 50,
    targetKb: 35,
    requireNameDate: false,
    rules: [
      "Dimensions: 200 × 230 pixels, size strictly 20KB to 50KB.",
      "Plain white or light-colored background."
    ]
  },
  {
    slug: "tnpsc-tamil-nadu-photo-resizer",
    examName: "TNPSC (Tamil Nadu PSC)",
    title: "TNPSC OTR Photo Resizer 20KB to 50KB (3.5cm × 4.5cm + Name/Date)",
    description: "Resize photo with Name & Date strip to 20KB–50KB for TNPSC One Time Registration, Group 1, Group 2, and Group 4.",
    widthPx: 350,
    heightPx: 450,
    dimensionLabel: "3.5 cm × 4.5 cm (350×450 px)",
    minKb: 20,
    maxKb: 50,
    targetKb: 36,
    requireNameDate: true,
    rules: [
      "TNPSC OTR requires Name of Applicant and Date of Photo printed at the bottom of the photograph.",
      "File size strictly between 20KB and 50KB in JPG format."
    ]
  },
  {
    slug: "rpsc-rajasthan-photo-resizer",
    examName: "RPSC (Rajasthan PSC)",
    title: "RPSC SSO OTR Photo Resizer 50KB to 100KB Online (240 × 320 px)",
    description: "Resize passport photo to 240×320 pixels and 50KB–100KB for Rajasthan SSO ID and RPSC RAS forms.",
    widthPx: 240,
    heightPx: 320,
    dimensionLabel: "240 × 320 pixels",
    minKb: 50,
    maxKb: 100,
    targetKb: 72,
    requireNameDate: false,
    rules: [
      "Rajasthan SSO OTR requires file size between 50KB and 100KB.",
      "Dimensions: 240 × 320 pixels in JPEG format."
    ]
  },
  {
    slug: "wbpsc-west-bengal-photo-resizer",
    examName: "WBPSC (West Bengal PSC)",
    title: "WBPSC Photo Resizer 20KB to 100KB Online (138 × 177 Pixels)",
    description: "Resize photograph to exact 138×177 pixels and 20KB–100KB for WBCS and WBPSC Clerkship forms.",
    widthPx: 138,
    heightPx: 177,
    dimensionLabel: "138 × 177 pixels (3.5cm × 4.5cm)",
    minKb: 20,
    maxKb: 100,
    targetKb: 45,
    requireNameDate: false,
    rules: [
      "Dimensions: 138 × 177 pixels.",
      "File size strictly between 20KB and 100KB in JPG format."
    ]
  },
  {
    slug: "parivahan-driving-license-photo-resizer",
    examName: "Parivahan Driving License (Sarathi)",
    title: "Parivahan Driving License Photo Resizer Under 20KB (200 × 230 px)",
    description: "Resize photo to 200×230 pixels and strictly under 20KB for Sarathi Parivahan Learner and Driving License applications.",
    widthPx: 200,
    heightPx: 230,
    dimensionLabel: "200 × 230 pixels",
    minKb: 5,
    maxKb: 20,
    targetKb: 16,
    requireNameDate: false,
    rules: [
      "Sarathi Parivahan portal strictly rejects photos above 20KB.",
      "Dimensions must be 200 × 230 pixels in JPG/JPEG format."
    ]
  },
  {
    slug: "cat-mba-exam-photo-resizer",
    examName: "IIM CAT MBA Exam",
    title: "CAT Exam Photo Resizer Online (30mm × 45mm, Under 80KB / 1MB)",
    description: "Format passport photograph to exact 30mm × 45mm ratio for IIM CAT registration.",
    widthPx: 300,
    heightPx: 450,
    dimensionLabel: "30 mm × 45 mm (300×450 px)",
    minKb: 20,
    maxKb: 80,
    targetKb: 55,
    requireNameDate: false,
    rules: [
      "Plain white background, photograph not older than 6 months.",
      "Standard JPG/JPEG format."
    ]
  }
];