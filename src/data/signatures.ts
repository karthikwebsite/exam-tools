export interface SignaturePreset {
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
  photoSlug: string;
  rules: string[];
}

export const SIGNATURE_PRESETS: SignaturePreset[] = [
  {
    slug: "ssc-signature-resizer",
    examName: "SSC (CGL, CHSL, GD, MTS)",
    title: "SSC Signature Resizer 10KB to 20KB Online (4.0cm × 2.0cm)",
    description: "Resize and compress signature for SSC CGL, CHSL, GD, and MTS forms to 10KB–20KB with clean white background.",
    widthPx: 400,
    heightPx: 200,
    dimensionLabel: "4.0 cm × 2.0 cm (400×200 px)",
    minKb: 10,
    maxKb: 20,
    targetKb: 15,
    photoSlug: "ssc-photo-resizer",
    rules: [
      "File size must be strictly between 10KB and 20KB.",
      "Sign with black or blue ink on plain unruled white paper.",
      "Signature must not be in ALL CAPITAL letters."
    ]
  },
  {
    slug: "upsc-signature-resizer",
    examName: "UPSC (CSE, NDA, CDS)",
    title: "UPSC Signature Resizer 20KB to 300KB Online (350×350 to 1000×1000 px)",
    description: "Convert signature image for UPSC Civil Services, NDA, and CDS OTR registration with exact pixel and KB compliance.",
    widthPx: 400,
    heightPx: 400,
    dimensionLabel: "400 × 400 px (Min 350×350 px)",
    minKb: 20,
    maxKb: 300,
    targetKb: 45,
    photoSlug: "upsc-photo-resizer",
    rules: [
      "Resolution must be at least 350×350 pixels.",
      "File size between 20KB and 300KB in JPG format.",
      "Clear black ink signature on white paper."
    ]
  },
  {
    slug: "rrb-railway-signature-resizer",
    examName: "RRB Railway (NTPC, Group D, ALP)",
    title: "RRB Railway Signature Resizer 10KB to 40KB (50mm × 20mm)",
    description: "Free online signature resizer for RRB NTPC, Group D, and ALP recruitment portals.",
    widthPx: 500,
    heightPx: 200,
    dimensionLabel: "50 mm × 20 mm (500×200 px)",
    minKb: 10,
    maxKb: 40,
    targetKb: 22,
    photoSlug: "rrb-railway-photo-resizer",
    rules: [
      "Size must be between 10KB and 40KB.",
      "Running handwriting only (block/capital letters rejected)."
    ]
  },
  {
    slug: "ibps-po-clerk-signature-resizer",
    examName: "IBPS (PO, Clerk, RRB)",
    title: "IBPS Signature Resizer 10KB to 20KB (140 × 60 Pixels)",
    description: "Resize signature to exact 140×60 pixels and 10KB–20KB for IBPS PO, Clerk, and RRB online forms.",
    widthPx: 140,
    heightPx: 60,
    dimensionLabel: "140 × 60 pixels",
    minKb: 10,
    maxKb: 20,
    targetKb: 14,
    photoSlug: "ibps-po-clerk-photo-resizer",
    rules: [
      "Exact preferred dimensions: 140 × 60 pixels.",
      "File size strictly 10KB to 20KB in black ink on white paper."
    ]
  },
  {
    slug: "sbi-po-clerk-signature-resizer",
    examName: "SBI (PO, Clerk, SO)",
    title: "SBI Signature Resizer 10KB to 20KB (140 × 60 px)",
    description: "Instant online signature compressor for SBI PO and Clerk applications.",
    widthPx: 140,
    heightPx: 60,
    dimensionLabel: "140 × 60 pixels",
    minKb: 10,
    maxKb: 20,
    targetKb: 14,
    photoSlug: "sbi-po-clerk-photo-resizer",
    rules: [
      "Dimensions: 140 × 60 pixels.",
      "File size between 10KB and 20KB."
    ]
  },
  {
    slug: "neet-ug-signature-resizer",
    examName: "NTA NEET UG",
    title: "NEET Signature Resizer 4KB to 30KB Online",
    description: "Resize and whiten background of signature for NTA NEET UG registration to 4KB–30KB.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 4,
    maxKb: 30,
    targetKb: 16,
    photoSlug: "neet-ug-photo-resizer",
    rules: [
      "Full signature in running handwriting with black pen on white paper.",
      "File size between 4KB and 30KB."
    ]
  },
  {
    slug: "jee-main-signature-resizer",
    examName: "NTA JEE Main",
    title: "JEE Main Signature Resizer 4KB to 30KB Online",
    description: "Compress signature for NTA JEE Main application form to 4KB–30KB.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 4,
    maxKb: 30,
    targetKb: 16,
    photoSlug: "jee-main-photo-resizer",
    rules: [
      "JPG/JPEG format only.",
      "Size between 4KB and 30KB."
    ]
  },
  {
    slug: "pan-card-nsdl-signature-resizer",
    examName: "PAN Card (NSDL / Protean)",
    title: "NSDL PAN Card Signature Resizer (200 × 450 px / 2×4.5 cm, Under 50KB)",
    description: "Convert signature to exact 2cm × 4.5cm (200×450 px) and under 50KB for NSDL PAN Card online form.",
    widthPx: 450,
    heightPx: 200,
    dimensionLabel: "4.5 cm × 2.0 cm (450×200 px)",
    minKb: 5,
    maxKb: 50,
    targetKb: 25,
    photoSlug: "pan-card-nsdl-photo-resizer",
    rules: [
      "Dimensions 2cm height × 4.5cm width.",
      "Maximum file size 50KB in JPEG format."
    ]
  },
  {
    slug: "passport-seva-signature-resizer",
    examName: "Indian Passport Seva",
    title: "Passport Seva Signature Resizer Under 20KB",
    description: "Resize signature cleanly under 20KB for Indian Passport Seva online portal.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "350 × 150 px",
    minKb: 5,
    maxKb: 20,
    targetKb: 15,
    photoSlug: "passport-seva-photo-resizer",
    rules: [
      "Plain white background without dark shadows.",
      "File size under 20KB in JPG format."
    ]
  },
  {
    slug: "kpsc-signature-resizer",
    examName: "KPSC (Karnataka PSC)",
    title: "KPSC Signature Resizer Online (Karnataka PSC Exam Specs)",
    description: "Resize signature for KPSC KAS, FDA, SDA, and PDO applications to exact KB limits.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 10,
    maxKb: 40,
    targetKb: 20,
    photoSlug: "kpsc-photo-resizer",
    rules: [
      "File size typically 10KB to 40KB.",
      "Sign with black or blue ballpoint pen on white paper."
    ]
  },
  {
    slug: "uppsc-signature-resizer",
    examName: "UPPSC (Uttar Pradesh PSC)",
    title: "UPPSC OTR Signature Resizer 10KB to 30KB (3.5cm × 1.5cm)",
    description: "Format signature for UPPSC OTR, PCS, and RO/ARO recruitment forms.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 10,
    maxKb: 30,
    targetKb: 18,
    photoSlug: "uppsc-photo-resizer",
    rules: [
      "Size between 10KB and 30KB.",
      "JPG/JPEG format only."
    ]
  },
  {
    slug: "bpsc-signature-resizer",
    examName: "BPSC (Bihar PSC)",
    title: "BPSC Signature Resizer Under 15KB (220 × 100 px)",
    description: "Compress signature under 15KB and 220×100 pixels for BPSC TRE and Civil Services.",
    widthPx: 220,
    heightPx: 100,
    dimensionLabel: "220 × 100 pixels",
    minKb: 5,
    maxKb: 15,
    targetKb: 12,
    photoSlug: "bpsc-photo-resizer",
    rules: [
      "Strictly under 15KB.",
      "Dimensions 220 × 100 pixels."
    ]
  },
  {
    slug: "resize-signature-to-10kb",
    examName: "10KB Signature Compressor",
    title: "Resize Signature to 10KB Online Free (JPG Compressor)",
    description: "Compress any scanned or mobile-clicked signature to exact 10KB without losing ink sharpness.",
    widthPx: 300,
    heightPx: 120,
    dimensionLabel: "300 × 120 px",
    minKb: 5,
    maxKb: 10,
    targetKb: 9,
    photoSlug: "resize-photo-to-20kb",
    rules: [
      "Output guaranteed under 10KB.",
      "Includes automatic white background cleaner."
    ]
  },
  {
    slug: "resize-signature-to-20kb",
    examName: "20KB Signature Compressor",
    title: "Resize Signature to 20KB Online Free for Govt Forms",
    description: "Reduce signature image size under 20KB instantly for SSC, IBPS, and State PSC forms.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "350 × 150 px",
    minKb: 10,
    maxKb: 20,
    targetKb: 16,
    photoSlug: "resize-photo-to-50kb",
    rules: [
      "Output compressed cleanly under 20KB.",
      "100% browser-based privacy."
    ]
  },
  {
    slug: "signature-white-background-cleaner",
    examName: "Signature White Background Cleaner",
    title: "Make Signature Background Pure White Online Free (Mobile Camera Fix)",
    description: "Remove gray shadows from mobile camera signature photos and turn paper background pure white.",
    widthPx: 400,
    heightPx: 160,
    dimensionLabel: "400 × 160 px",
    minKb: 10,
    maxKb: 30,
    targetKb: 18,
    photoSlug: "add-name-date-on-photo",
    rules: [
      "Automatically removes yellow/gray paper shadows.",
      "Sharpens black/blue ink strokes."
    ]
  },
  {
    slug: "cuet-ug-pg-signature-resizer",
    examName: "NTA CUET (UG & PG)",
    title: "CUET Signature Resizer 4KB to 30KB Online (3.5cm × 1.5cm)",
    description: "Resize and clean signature background for NTA CUET UG and PG registration to 4KB–30KB.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 4,
    maxKb: 30,
    targetKb: 16,
    photoSlug: "cuet-ug-pg-photo-resizer",
    rules: [
      "Full signature in running handwriting with black ink on white paper.",
      "File size strictly between 4KB and 30KB in JPG/JPEG format."
    ]
  },
  {
    slug: "gate-jam-signature-resizer",
    examName: "GATE & IIT JAM",
    title: "GATE Signature Resizer 5KB to 150KB Online (560 × 160 px)",
    description: "Format signature image to 560×160 pixels and 5KB–150KB for GATE and IIT JAM GOAPS portal.",
    widthPx: 560,
    heightPx: 160,
    dimensionLabel: "560 × 160 pixels (2cm × 7cm)",
    minKb: 5,
    maxKb: 150,
    targetKb: 45,
    photoSlug: "gate-jam-photo-resizer",
    rules: [
      "Sign inside a 2cm × 7cm rectangular box using black or dark blue ink.",
      "Signature must cover 70–80% of the image area."
    ]
  },
  {
    slug: "kea-kcet-pgcet-signature-resizer",
    examName: "KEA Karnataka (KCET / PGCET)",
    title: "KEA KCET & PGCET Signature Resizer 5KB to 40KB Online (Karnataka)",
    description: "Resize signature under 40KB for KEA KCET, PGCET, and Karnataka NEET counselling registration.",
    widthPx: 140,
    heightPx: 60,
    dimensionLabel: "140 × 60 pixels",
    minKb: 5,
    maxKb: 40,
    targetKb: 18,
    photoSlug: "kea-kcet-pgcet-photo-resizer",
    rules: [
      "File size strictly between 5KB and 40KB in JPG format.",
      "Use black or blue ballpoint pen on plain white paper."
    ]
  },
  {
    slug: "mpsc-tnpsc-signature-resizer",
    examName: "MPSC & TNPSC State PSC",
    title: "MPSC & TNPSC Signature Resizer 10KB to 20KB Online (140 × 60 px)",
    description: "Compress signature to 10KB–20KB with pure white paper cleaner for MPSC and TNPSC OTR portals.",
    widthPx: 140,
    heightPx: 60,
    dimensionLabel: "140 × 60 pixels (3.5cm × 1.5cm)",
    minKb: 10,
    maxKb: 20,
    targetKb: 15,
    photoSlug: "mpsc-maharashtra-photo-resizer",
    rules: [
      "File size between 10KB and 20KB in JPG/JPEG format.",
      "Running handwriting only (block letters rejected)."
    ]
  },
  {
    slug: "agniveer-army-airforce-signature-resizer",
    examName: "Indian Army Agniveer / Airforce",
    title: "Agniveer Signature Resizer 10KB to 20KB & 10KB to 50KB Online",
    description: "Resize signature for Join Indian Army Agniveer, Airforce Agniveer Vayu, and Navy forms.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "3.5 cm × 1.5 cm",
    minKb: 10,
    maxKb: 20,
    targetKb: 15,
    photoSlug: "agniveer-army-airforce-photo-resizer",
    rules: [
      "Sign on plain white paper with black ink.",
      "Keep file size between 10KB and 20KB."
    ]
  },
  {
    slug: "parivahan-driving-license-signature-resizer",
    examName: "Parivahan Driving License (Sarathi)",
    title: "Parivahan Driving License Signature Resizer Under 20KB (200 × 100 px)",
    description: "Resize signature under 20KB for Sarathi Parivahan Learner and Driving License applications.",
    widthPx: 200,
    heightPx: 100,
    dimensionLabel: "200 × 100 pixels",
    minKb: 5,
    maxKb: 20,
    targetKb: 14,
    photoSlug: "parivahan-driving-license-photo-resizer",
    rules: [
      "Sarathi Parivahan rejects signature images above 20KB.",
      "Clean white background without gray shadows."
    ]
  },
  {
    slug: "resize-signature-to-15kb",
    examName: "15KB Signature Compressor",
    title: "Resize Signature to 15KB Online Free (Exact KB Target)",
    description: "Compress any scanned or mobile signature photo to exact 15KB without losing ink sharpness.",
    widthPx: 300,
    heightPx: 120,
    dimensionLabel: "300 × 120 px",
    minKb: 5,
    maxKb: 15,
    targetKb: 13,
    photoSlug: "resize-photo-to-20kb",
    rules: [
      "Output guaranteed under 15KB.",
      "Includes automatic white background cleaner."
    ]
  },
  {
    slug: "resize-signature-to-30kb",
    examName: "30KB Signature Compressor",
    title: "Resize Signature to 30KB Online Free for NTA & State Forms",
    description: "Shrink signature image cleanly under 30KB for NEET, JEE, CUET, and State PSC portals.",
    widthPx: 350,
    heightPx: 150,
    dimensionLabel: "350 × 150 px",
    minKb: 10,
    maxKb: 30,
    targetKb: 22,
    photoSlug: "resize-photo-to-50kb",
    rules: [
      "Output compressed cleanly under 30KB.",
      "100% browser-based privacy."
    ]
  }
];